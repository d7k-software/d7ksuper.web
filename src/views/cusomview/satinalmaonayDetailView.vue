<template>
  <div class="vx-row">
    <!-- <span
      >{{ bolum }} - {{ kisi }} - {{ note0 }} - {{ note1 }} - {{ note2 }}</span
    > -->
    <!-- <span v-for="(alim, i) in alimListesi" :key="i">
        {{ alim.KOD }}
      </span> -->

    <div class="vx-col sm:w-4/12 w-full" title="Basic" code-toggler>
      <div
        class="vx-row w-full demo-alignment"
        style="margin: 0; background-color: wheat"
      >
        <vs-list class="vx-col sm:w-4/12 w-full" style="margin: 0">
          <vs-list-item title="Talep Eden Bölüm"></vs-list-item>
          <vs-list-item :subtitle="bolum"></vs-list-item>
          <vs-list-item title="Talep Eden Personel"></vs-list-item>
          <vs-list-item :subtitle="kisi"></vs-list-item>
        </vs-list>
        <vs-list class="vx-col sm:w-7/12 w-full" style="margin: 0">
          <vs-list-item title="Notlar"></vs-list-item>
          <vs-list-item :subtitle="note0"></vs-list-item>
          <vs-list-item :subtitle="note1"></vs-list-item>
          <vs-list-item :subtitle="note2"></vs-list-item>
        </vs-list>
      </div>
    </div>
    <div class="vx-col sm:w-4/12 w-full" title="Basic" code-toggler>
      <div
        class="vx-row w-full demo-alignment"
        style="margin: 0; background-color: wheat"
      >
        <vs-list class="vx-col sm:w-4/12 w-full" style="margin: 0">
          <vs-list-item title="Son Alım 1"></vs-list-item>
          <vs-list-item :subtitle="SonAlimTarih1"></vs-list-item>
          <vs-list-item :subtitle="SonAlimMiktar1"></vs-list-item>
          <vs-list-item :subtitle="SonAlimFiyat1"></vs-list-item>
        </vs-list>
        <vs-list class="vx-col sm:w-4/12 w-full" style="margin: 0">
          <vs-list-item title="Son Alım 2"></vs-list-item>
          <vs-list-item :subtitle="SonAlimTarih2"></vs-list-item>
          <vs-list-item :subtitle="SonAlimMiktar2"></vs-list-item>
          <vs-list-item :subtitle="SonAlimFiyat2"></vs-list-item>
        </vs-list>
        <vs-list class="vx-col sm:w-3/12 w-full" style="margin: 0">
          <vs-list-item title="Son Alım 3"></vs-list-item>
          <vs-list-item :subtitle="SonAlimTarih3"></vs-list-item>
          <vs-list-item :subtitle="SonAlimMiktar3"></vs-list-item>
          <vs-list-item :subtitle="SonAlimFiyat3"></vs-list-item>
        </vs-list>
      </div>
    </div>

    <div class="vx-col sm:w-4/12 w-full" title="Basic" code-toggler>
      <div
        class="vx-row w-full demo-alignment"
        style="margin: 0; background-color: wheat"
      >
        <vs-list class="vx-col sm:w-4/12 w-full" style="margin: 0">
          <vs-list-item title="Alınan Teklif 1"></vs-list-item>
          <vs-list-item :subtitle="TeklifTedarikci1"></vs-list-item>
          <vs-list-item :subtitle="TeklifFiyat1"></vs-list-item>
        </vs-list>
        <vs-list class="vx-col sm:w-4/12 w-full" style="margin: 0">
          <vs-list-item title="Alınan Teklif 2"></vs-list-item>
          <vs-list-item :subtitle="TeklifTedarikci2"></vs-list-item>
          <vs-list-item :subtitle="TeklifFiyat2"></vs-list-item>
        </vs-list>
        <vs-list class="vx-col sm:w-3/12 w-full" style="margin: 0">
          <vs-list-item title="Alınan Teklif 3"></vs-list-item>
          <vs-list-item :subtitle="TeklifTedarikci3"></vs-list-item>
          <vs-list-item :subtitle="TeklifFiyat3"></vs-list-item>
        </vs-list>
      </div>
    </div>
  </div>
</template>

<script>
import { DxDataGrid, DxColumn } from "devextreme-vue/data-grid";
import moment from "moment";

import ArrayStore from "devextreme/data/array_store";
import DataSource from "devextreme/data/data_source";

export default {
  name: "satinalmaonayDetailView",
  components: { DxDataGrid, DxColumn },
  props: {
    alimlar: {
      type: Array,
      default: [],
    },
    teklifler: {
      type: Array,
      default: [],
    },
    artNo: {
      type: String,
      default: "",
    },

    bolum: {
      type: String,
      default: "",
    },
    kisi: {
      type: String,
      default: "",
    },
    note0: {
      type: String,
      default: "",
    },
    note1: {
      type: String,
      default: "",
    },
    note2: {
      type: String,
      default: "",
    },
    talepmiktari: {
      type: String,
      default: "",
    },
    kod: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      alimListesi: this.getAlimlar(this.kod),
      teklifListesi: this.getTeklfiler(this.artNo),
      SonAlimTarih1: "",
      SonAlimTarih2: "",
      SonAlimTarih3: "",
      SonAlimMiktar1: "",
      SonAlimMiktar2: "",
      SonAlimMiktar3: "",
      SonAlimFiyat1: "",
      SonAlimFiyat2: "",
      SonAlimFiyat3: "",

      TeklifTedarikci1: "",
      TeklifFiyat1: "",

      TeklifTedarikci2: "",
      TeklifFiyat2: "",

      TeklifTedarikci3: "",
      TeklifFiyat3: "",
    };
  },
  methods: {
    getAlimlar(key) {
      var list = this.alimlar.filter((s) => s.KOD == key);
      var say = 0;
      list.forEach((or) => {
        say = say + 1;
        if (say == 1) {
          this.SonAlimTarih1 = this.formatDate(or.TARIH);
          this.SonAlimMiktar1 = or.SF_MIKTAR + " " + or.SF_UNIT;
          this.SonAlimFiyat1 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
        if (say == 2) {
          this.SonAlimTarih2 = this.formatDate(or.TARIH);
          this.SonAlimMiktar2 = or.SF_MIKTAR + " " + or.SF_UNIT;
          this.SonAlimFiyat2 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
        if (say == 3) {
          this.SonAlimTarih3 = this.formatDate(or.TARIH);
          this.SonAlimMiktar3 = or.SF_MIKTAR + " " + or.SF_UNIT;
          this.SonAlimFiyat3 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
      });
      console.clear();
      console.log(this.SonAlimTarih1);
      return list;
    },
    getTeklfiler(key) {
      var list = this.teklifler.filter((s) => s.ARTNO == key);

      var say = 0;
      list.forEach((or) => {
        say = say + 1;
        if (say == 1) {
          this.TeklifTedarikci1 = or.AD;
          this.TeklifFiyat1 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
        if (say == 2) {
          this.TeklifTedarikci2 = or.AD;
          this.TeklifFiyat2 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
        if (say == 3) {
          this.TeklifTedarikci3 = or.AD;
          this.TeklifFiyat3 = or.OR_FIYAT + " " + or.PRICEUNIT;
        }
      });

      console.log(list);
      return list;
    },
    formatDate(newDate) {
      return moment(newDate).format("DD/MM/YYYY");
    },
  },
  created() {
    this.getAlimlar(this.kod);
    this.getTeklfiler(this.artNo);
  },
};
</script>

<style>
</style>
