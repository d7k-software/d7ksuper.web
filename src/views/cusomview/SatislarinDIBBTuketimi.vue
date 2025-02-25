<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col sm:w-2/12 w-full">
            <label for="">Başlangıç Tarihi</label>
            <DxDateBox
              placeholder="Başlangıç Tarihi"
              type="date"
              show-clear-button
              v-model="searcKriter.basTarih"
              :format="kriterDateFormat"
              display-format="yyyy-MM-dd"
            />
          </div>
          <div class="vx-col sm:w-2/12 w-full">
            <label for="">Bitiş Tarihi</label>
            <DxDateBox
              placeholder="Bitiş Tarihi"
              type="date"
              show-clear-button
              v-model="searcKriter.bitTarih"
              :format="kriterDateFormat"
              display-format="yyyy-MM-dd"
            />
          </div>
          <div class="vx-col sm:w-6/12 w-full"></div>
          <div class="vx-col sm:w-1/12 w-full">
            <DxButton
              text="Temizle"
              type="danger"
              @click="clearKriter"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/12 w-full">
            <DxButton
              text="Listele"
              type="success"
              @click="listele"
              class="w-full"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full mt-4">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="false"
          height="60vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
          />

          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumn :width="80" data-field="ID" caption="ID" :visible="false" />
          <DxGroupPanel :visible="true" />
          <DxColumnFixing :enabled="true" />

          <DxColumn
            :width="140"
            data-field="KOD"
            caption="Kod"
            :allow-editing="false"
          />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />

          <DxColumn
            :width="140"
            data-field="MIKTAR"
            caption="Miktar"
            format="#,##0"
            data-type="number"
            :allow-editing="false"
          />
          <DxSummary>
            <DxTotalItem
              column="MIKTAR"
              value-format="#,##0"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
            <DxTotalItem
              column="TUTAR"
              value-format="#,##0.00"
              summary-type="sum"
              display-format="{0}"
              alignment="right"
            />
          </DxSummary>
          <DxColumn
            :width="140"
            data-field="FIYAT"
            caption="Birim Fiyat"
            format="#,##0.00"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            :width="140"
            data-field="TUTAR"
            caption="Tutar"
            format="#,##0.00"
            data-type="number"
          />
          <DxColumn
            :width="80"
            data-field="BIRIM"
            caption="Birim"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ACIKLAMA"
            caption="Açıklama"
            :allow-editing="false"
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
  DxSelection,
  DxTotalItem,
  DxSummary,
} from "devextreme-vue/data-grid";
import DxSelectBox from "devextreme-vue/select-box";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import DxButton from "devextreme-vue/button";

import moment from "moment";

export default {
  components: {
    moment,
    DxSelectBox,
    DxSelection,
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
    ArrayStore,
    DataSource,
    DxDateBox,
    DxButton,
    DxTotalItem,
    DxSummary,
  },
  props: {
    tezgahKod: {
      type: String,
    },
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      kriterDateFormat: { year: "numeric", month: "2-digit", day: "2-digit" },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      searcKriter: {
        basTarih: new Date(new Date().setDate(new Date().getDate() - 15)), // 15 gün önce,
        bitTarih: new Date(),
      },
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
        metin1: moment(this.searcKriter.basTarih).format("YYYY/MM/DD"),
        metin2: moment(this.searcKriter.bitTarih).format("YYYY/MM/DD"),
        queryKey: "SatisFaturalarininIrsaliyeDocNolari",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            var evrakListesi = satirlar
              .map((satir) => `'${satir.DOCTRACKINGNR}'`) // Her elemanı tek tırnak içine al
              .join(","); // Elemanları virgülle birleştir

            this.kriterler1 = {
              metin1: evrakListesi,
              queryKey: "SatislarinDIBBTuketimi2",
            };

            this.$http
              .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
              .then((response2) => {
                this.$vs.loading.close();
                if (response2.status == 200) {
                  var newSatirlar = JSON.parse(response2.data.data.dataJson);
                  this.dataSource = new DataSource({
                    store: new ArrayStore({
                      data: newSatirlar,
                    }),
                  });
                }
                this.dataSource.reload();
              })
              .catch((error) => {
                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
                this.$vs.loading.close();
              });
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async clearKriter() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.searcKriter.basTarih = new Date();
      this.searcKriter.basTarih.setDate(
        this.searcKriter.basTarih.getDate() - 15
      );

      this.searcKriter.bitTarih = new Date();
    },
  },
};
</script>
