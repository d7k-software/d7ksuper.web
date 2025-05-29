<template>
  <div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource1"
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
          height="25vh"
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
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            :width="120"
            caption="Durum"
            fixedPosition="right"
            cellTemplate="DurumTemplate"
          ></DxColumn>

          <template #DurumTemplate="{ data }">
            <div class="vx-row">
              <div
                class="vx-col w-full"
                v-if="data.data.ClsDurum == 'vrdBitti'"
              >
                <b-badge class="w-full" variant="danger">
                  Vardiya Bitti
                </b-badge>
              </div>
              <div
                class="vx-col w-full"
                v-if="data.data.ClsDurum == 'calisiyor'"
              >
                <b-badge
                  class="w-full"
                  variant="success"
                  v-if="data.data.ClsDurum == 'calisiyor'"
                >
                  Çalışıyor
                </b-badge>
              </div>
            </div>
          </template>
          <DxColumn
            :width="70"
            data-field="Sira"
            caption="Sıra No"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            :width="110"
            data-field="MpsNo"
            caption="MPS No"
            :allow-editing="false"
            :visible="true"
          />

          <DxColumn
            :width="110"
            data-field="Kod"
            caption="Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="110"
            data-field="Plaka"
            caption="Plaka"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MKod"
            caption="Müş. Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Miktar"
            caption="Miktar"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Uretim"
            caption="Üretilen"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Bakiye"
            caption="Bakiye"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="60"
            data-field="Vardiya"
            caption="Vard."
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="110"
            data-field="BsTar"
            caption="Pl.Baş.Tarih"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="BtSaat"
            caption="Pl.Baş.Saat"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="80"
            data-field="Sure"
            caption="Sure"
            data-type="number"
            format="#,##0.##"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LokmaAd"
            caption="Lokma/Kalıp"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="OtoHurdaBak"
            caption="Oto Hurda Bak"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
        </DxDataGrid>
      </div>
    </div>
    <hr />
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource2"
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
          height="25vh"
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
          <DxHeaderFilter :visible="false" />
          <DxFilterRow :visible="false" />
          <DxFilterPanel :visible="false" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            :width="120"
            caption="Durum"
            fixedPosition="right"
            cellTemplate="DurumTemplate"
          ></DxColumn>

          <template #DurumTemplate="{ data }">
            <div class="vx-row">
              <div
                class="vx-col w-full"
                v-if="data.data.ClsDurum == 'vrdBitti'"
              >
                <b-badge class="w-full" variant="danger">
                  Vardiya Bitti
                </b-badge>
              </div>
              <div
                class="vx-col w-full"
                v-if="data.data.ClsDurum == 'calisiyor'"
              >
                <b-badge
                  class="w-full"
                  variant="success"
                  v-if="data.data.ClsDurum == 'calisiyor'"
                >
                  Çalışıyor
                </b-badge>
              </div>
            </div>
          </template>
          <DxColumn
            :width="70"
            data-field="Sira"
            caption="Sıra No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="110"
            data-field="MpsNo"
            caption="MPS No"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="Kod"
            caption="Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="MKod"
            caption="Müş. Kod"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Miktar"
            caption="Miktar"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Uretim"
            caption="Üretilen"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="Bakiye"
            caption="Bakiye"
            data-type="number"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="60"
            data-field="Vardiya"
            caption="Vard."
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="110"
            data-field="BsTar"
            caption="Pl.Baş.Tarih"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="BtSaat"
            caption="Pl.Baş.Saat"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="80"
            data-field="Sure"
            caption="Sure"
            data-type="number"
            format="#,##0.##"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            data-field="LokmaAd"
            caption="Lokma/Kalıp"
            :allow-editing="false"
            :visible="true"
          />
          <DxColumn
            :width="90"
            data-field="OtoHurdaBak"
            caption="Oto Hurda Bak"
            data-type="number"
            :allow-editing="false"
            :visible="true"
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
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
  },

  components: {
    BTabs,
    BTab,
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
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource1: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSource2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
    };
  },
  watch: {
    evrak: {
      immediate: true,
      handler(newVal) {
        this.getTracking(newVal);
      },
    },
  },
  created() {},
  methods: {
    async getTracking(evrak) {
      this.dataSource1 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.dataSource2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      if (evrak == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah bilgisi boş olamaz..!",
          color: "red",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var jsonmodel = {
        TEZGAH: evrak.TEZGAH,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts3GetIsListesi",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response) => {
          if (response.status == 200) {
            if (response.data.succeeded == false) {
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Makro Hatası",
                text: response.data.message,
                acceptText: "Kapat",
                accept: null,
              });
              return;
            } else {
              var cevap = JSON.parse(response.data.data);

              if (cevap.result == true) {
                this.$vs.loading.close();
                var dataList = cevap.data;

                var list1 = dataList.List1;

                var list2 = dataList.List2;

                list1.forEach((or) => {
                  this.dataSource1
                    .store()
                    .insert(or)
                    .then(() => this.dataSource1.reload());
                });
                list2.forEach((or) => {
                  this.dataSource2
                    .store()
                    .insert(or)
                    .then(() => this.dataSource2.reload());
                });
              } else {
                this.$vs.loading.close();
              }
            }
          } else {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Api Hatası",
              text: response.data.message,
              position: "top-center",
            });
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.dialog({
            title: "Hata",
            text: response.message,
            color: "danger",
            acceptText: "Tamam",
          });
        });
    },
  },
};
</script>

<style></style>
