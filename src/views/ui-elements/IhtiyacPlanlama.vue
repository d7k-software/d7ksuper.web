<template lang="html">
  <transition name="popup-t">
    <div
      v-show="active"
      ref="con"
      :class="[`vs-popup-${color}`]"
      class="vs-component con-vs-popup"
      @click="close($event, true)"
    >
      <div :style="styleCon" class="vs-popup--background" />
      <div ref="popupx" :style="stylePopup" class="vs-popup">
        <header :style="styleHeader" class="vs-popup--header">
          <div class="vs-popup--title">
            <h3>{{ title }}</h3>
          </div>
          <vs-icon
            v-if="!buttonCloseHidden"
            ref="btnclose"
            :icon-pack="iconPack"
            :icon="iconClose"
            :style="stylePopup"
            class="vs-popup--close vs-popup--close--icon"
            @click="close"
          />
        </header>
        <div
          :style="styleContent"
          :class="classContent"
          class="vs-popup--content"
        >
          <div class="vs-row">
            <div class="vs-col w-full mt-3">
            <DxDataGrid
                class="ihtiyac-grid"
                :data-source="dataSource"
                :word-wrap-enabled="true"
                :show-borders="true"
                :show-row-lines="true"
                :row-alternation-enabled="false"
                :allow-column-reordering="true"
                :allow-column-resizing="true"
                :on-row-prepared="onRowPrepared"
                height="65vh"
              >
                <DxPaging :page-size="50" />
                <DxColumnFixing :enabled="false" />
                <DxColumnChooser :enabled="false" />
                <DxGroupPanel :visible="false" />
                <DxHeaderFilter :visible="false" />
                <DxFilterRow :visible="false" />
                <DxFilterPanel :visible="false" />
                <DxGrouping :auto-expand-all="false" />
                <DxEditing
                  :allow-updating="false"
                  :allow-adding="false"
                  :allow-deleting="false"
                  mode="cell"
                />

                <!-- Açıklama kolonu -->
                <DxColumn
                  data-field="ACIKLAMA"
                  caption="Açıklama"
                  :allow-editing="false"
                />

                <!-- Hafta kolonları: başlıklar backend sabitlerinden geliyor -->
                <DxColumn
                  data-field="BASLANGIC"
                  :caption="haftaKolonBasliklari['Başlangıç'] || 'Başlangıç'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W1"
                  :caption="haftaKolonBasliklari['+1. Hafta'] || '+1. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W2"
                  :caption="haftaKolonBasliklari['+2. Hafta'] || '+2. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W3"
                  :caption="haftaKolonBasliklari['+3. Hafta'] || '+3. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W4"
                  :caption="haftaKolonBasliklari['+4. Hafta'] || '+4. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W5"
                  :caption="haftaKolonBasliklari['+5. Hafta'] || '+5. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W6"
                  :caption="haftaKolonBasliklari['+6. Hafta'] || '+6. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W7"
                  :caption="haftaKolonBasliklari['+7. Hafta'] || '+7. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W8"
                  :caption="haftaKolonBasliklari['+8. Hafta'] || '+8. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W9"
                  :caption="haftaKolonBasliklari['+9. Hafta'] || '+9. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
                <DxColumn
                  data-field="W10"
                  :caption="haftaKolonBasliklari['+10. Hafta'] || '+10. Hafta'"
                  format="#,##0.###"
                  alignment="right"
                  data-type="number"
                  :allow-editing="false"
                />
              </DxDataGrid>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxEditing,
  DxSelection,
  DxSearchPanel,
  DxLookup,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxColumnFixing,
  DxSummary,
  DxTotalItem,
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import "devextreme/dist/css/dx.light.css";
var emitter = require("tiny-emitter/instance");
import _color from "../../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import { DxToast } from "devextreme-vue/toast";
import moment from "moment";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxEditing,
    DxSelection,
    DxLookup,
    DxButton,
    DxSearchPanel,
    DxToast,
    DxToolbar,
    DxItem,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxColumnFixing,
    moment,
    DxSummary,
    DxTotalItem,
  },
  data() {
    return {
      component: "",
      seciliSatirDatasi: null,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      haftaKolonBasliklari: {},
    };
  },
  name: "ihtiyac-planlama",
  props: {
    color: {
      default: "primary",
      type: String,
    },
    active: {
      default: false,
      type: Boolean,
    },
    title: {
      default: "popup",
      type: String,
    },
    buttonCloseHidden: {
      default: false,
      type: Boolean,
    },
    fullscreen: {
      default: true,
      type: Boolean,
    },
    backgroundColor: {
      default: null,
      type: String,
    },
    backgroundColorPopup: {
      default: "rgb(255,255,255)",
      type: String,
    },
    styleContent: {
      default: null,
      type: String,
    },
    classContent: {
      default: null,
      type: String,
    },
    iconPack: {
      default: "material-icons",
      type: String,
    },
    iconClose: {
      default: "close",
      type: String,
    },
    compKey: {
      type: String,
      default: "",
    },
  },
  computed: {
    styleHeader() {
      return {
        color: _color.getColor(this.color, 1),
      };
    },
    styleAfter() {
      return {
        background: _color.getColor(this.color, 1),
      };
    },
    styleCon() {
      return {
        background: _color.getColor(this.backgroundColor, 1),
      };
    },
    stylePopup() {
      return {
        background: _color.getColor(this.backgroundColorPopup, 1),
      };
    },
  },
  watch: {
    dataKontrol(newVal) {
      // model1Value değiştiğinde model2Value'yi güncelle
      this.userSettingJson = JSON.parse(newVal);
    },
    active(data) {
      if (data == true) {
        this.dataGetir();
      }
    },
  },
  mounted() {
    this.insertBody();
    emitter.on(
      "IhtiyacAnaliziSatirDoldur",
      function (componentKey, satirDatasi) {
        self.component = componentKey;
        self.seciliSatirDatasi = satirDatasi;
      }
    );
  },
  created() {},
  methods: {
    async dataGetir() {
      this.seciliSatirDatasi = self.seciliSatirDatasi;

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      var kriterler1 = {
        metin1: this.seciliSatirDatasi.KOD,
        queryKey: "IhtiyacAnaliziRaporu",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((resX) => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          const haftaBaslangic = degerT.find(
            (x) => x.ACIKLAMA === "Hafta Başlangıç"
          );
          const haftaBitis = degerT.find((x) => x.ACIKLAMA === "Hafta Bitiş");

          if (haftaBaslangic && haftaBitis) {
            const basliklar = {};
            Object.keys(haftaBaslangic).forEach((key) => {
              if (key !== "ACIKLAMA") {
                // Örnek: "Başlangıç\n(09/03/2026 - 15/03/2026)"
                basliklar[
                  key
                ] = `${key}\n(${haftaBaslangic[key]} - ${haftaBitis[key]})`;
              }
            });
            this.haftaKolonBasliklari = basliklar;
          } else {
            this.haftaKolonBasliklari = {};
          }

          // Grid için, noktalı alan adlarını (\"+1. Hafta\" gibi) sade alanlara taşı
          const gridData = degerT.map((row) => {
            if (
              row.ACIKLAMA === "Hafta Başlangıç" ||
              row.ACIKLAMA === "Hafta Bitiş"
            ) {
              return row;
            }

            return {
              ...row,
              BASLANGIC: Number(row["Başlangıç"] || 0),
              W1: Number(row["+1. Hafta"] || 0),
              W2: Number(row["+2. Hafta"] || 0),
              W3: Number(row["+3. Hafta"] || 0),
              W4: Number(row["+4. Hafta"] || 0),
              W5: Number(row["+5. Hafta"] || 0),
              W6: Number(row["+6. Hafta"] || 0),
              W7: Number(row["+7. Hafta"] || 0),
              W8: Number(row["+8. Hafta"] || 0),
              W9: Number(row["+9. Hafta"] || 0),
              W10: Number(row["+10. Hafta"] || 0),
            };
          });

          // Hafta Başlangıç / Hafta Bitiş satırlarını grid datasından çıkar
          const filteredData = gridData.filter(
            (x) =>
              x.ACIKLAMA !== "Hafta Başlangıç" && x.ACIKLAMA !== "Hafta Bitiş"
          );

          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: filteredData,
            }),
          });
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    onRowPrepared(e) {
      if (e.rowType === "data" && e.data && e.data.ACIKLAMA === "Kalan Stok") {
        if (e.rowElement && e.rowElement.style) {
          e.rowElement.style.backgroundColor = "#e6f4ff"; // hafif açık mavi
        }
      }
    },
    giveColor(color) {
      return _color.rColor(color);
    },
    close(event, con) {
      if (con) {
        if (
          event.target.className &&
          event.target.className.indexOf &&
          event.target.className.indexOf("vs-popup--background") != -1
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        } else if (
          !this.buttonCloseHidden &&
          event.srcElement == this.$refs.btnclose.$el
        ) {
          this.$emit("update:active", false);
          this.$emit("close", false);
        }
      }
    },
    insertBody() {
      let elx = this.$refs.con;
      document.body.insertBefore(elx, document.body.firstChild);
    },
  },
};
</script>

<style>
.ihtiyac-grid .dx-header-row .dx-datagrid-text-content {
  color: #000000 !important;
  font-weight: 600;
}
</style>
