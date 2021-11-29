<template lang="html">
   <transition name="popup-t">
      <div
         v-show="active"
         ref="con"
         :class="[`vs-popup-${color}`,{'fullscreen':fullscreen}]"
         class="vs-component con-vs-popup"
         @click="close($event,true)">
      <div
         :style="styleCon"
         class="vs-popup--background"/>
         <div
            ref="popupx"
            :style="stylePopup"
            class="vs-popup">
            <header
               :style="styleHeader"
               class="vs-popup--header">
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
               class="vs-popup--content">
                <div id="data-grid-demo">
<DxDataGrid
      id="gridContainer"
      :data-source="veriler"
       :allow-column-reordering="true"
      :show-borders="true"
      :selected-row-keys="selectedItemKeys"
      @selection-changed="selectionChanged"
       :show-row-lines="true"
       :onToolbarPreparing="duzenleButonlari"
       @editing-start="logEvent('EditingStart')"
      @init-new-row="logEvent('InitNewRow')"
      @row-inserting="logEvent('RowInserting')"
      @row-inserted="logEvent('RowInserted')"
      @row-updating="logEvent('RowUpdating')"
      @row-updated="logEvent('RowUpdated')"
      @row-removing="logEvent('RowRemoving')"
      @row-removed="logEvent('RowRemoved')"
      @saving="logEvent('Saving')"
      @saved="logEvent('Saved')"
      @edit-canceling="logEvent('EditCanceling')"
      @edit-canceled="logEvent('EditCanceled')"
    >
    <DxEditing
        :allow-updating="true"
        :allow-adding="true"
        :allow-deleting="true"
        mode="batch"
      />
      <DxPaging :enabled="false"/>
      <DxSelection mode="none"/>
      <DxSearchPanel :visible="true"/>
      <DxColumn
        :width="150"
        data-field="KOD"
        caption="KOD"
      />
      <DxColumn
      width="%100"
        data-field="AD"
        caption="AD"
      />    
    </DxDataGrid>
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
} from "devextreme-vue/data-grid";
import DxToolbar, { DxItem } from "devextreme-vue/toolbar";
import { DxButton } from "devextreme-vue/button";
import "devextreme/dist/css/dx.light.css";

import _color from "../components/color.js";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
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

    DxToolbar,
    DxItem,
  },
  data() {
    return {
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      deleteRecords: () => {
        // this.selectedItemKeys.forEach((key) => {
        //   this.dataSource.store().remove(key);
        // });
        // this.selectedItemKeys = [];
        // this.dataSource.reload();
      },
    };
  },
  name: "GrupPopup",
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
      default: false,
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
    veriler: {
      type: Array,
      default: [],
    },
    tabloAdi: {
      default: "",
      type: String,
    },
    kosul: {
      default: "",
      type: String,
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
  mounted() {
    this.insertBody();
    this.initData();
  },
  methods: {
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
    initData() {},
    logEvent(eventName) {
      // if (eventName == "RowUpdated") {
        //burada haber verirken 3 faktörü dikkate alıcaz 
        //inserted
        //ss
        //removed
        //updated 
        //bunlardan biri olunca arka tarafa yeni veriyi yollayacağız oradaki select kutusu güncellenmiş olacak bizde buradan listeyi sunucuya atıp güncelleme yapmış olcaz.
      this.$emit("veridegisimiemit", this.tabloAdi,this.kosul,this.veriler);
      //}
      //update olayını ayrıca almak mümkün
      //silme ayrıca mümkün
      //kaydetme ayrıca mümkün nasıl yaparız düşünelim
    },
    duzenleButonlari(e) {
      e.toolbarOptions.items[0].showText = "always";
      e.toolbarOptions.items[0].options.text = "Yeni Satır Ekle";
      e.toolbarOptions.items[0].options.hint = "Satır Ekle";
      e.toolbarOptions.items[1].showText = "always";
      e.toolbarOptions.items[1].options.text = "Kaydet";
      e.toolbarOptions.items[1].options.hint = "Kaydet";
    },
  },
};
</script>
<style>
#data-grid-demo {
}
#gridDeleteSelected {
  position: absolute;
  z-index: 1;
  right: 0;
  margin: 1px;
  top: 0;
}

#gridDeleteSelected .dx-button-text {
  line-height: 0;
}
</style>

