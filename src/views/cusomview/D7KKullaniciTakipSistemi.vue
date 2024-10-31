<template>
  <div style="background-color: white;">
    <div class="flex w-full items-end justify-space-around mb-8 gap-x-4">
      <!-- <div>
            <DatePicker placeholder="Tarih Aralığı Seçini" v-model="date" format="DD/MM/YYYY" monday-first range
              :disabled-date="isDisabledDate" valueType="YYYY-MM-DDTHH:mm:ss.SSSZ" clearable></DatePicker>
          </div> -->
      <div class="centerx labelx">
        <vs-input label="Trace ID" placeholder="Trace ID Seçiniz" v-model="traceID" />
      </div>
      <div>
        <vs-select autocomplete label="Kullanıcı Seç" v-model="selectedUser" max-selected="1" multiple>
          <vs-select-item :key="index" :value="item.id" :text="item.fullName"
            v-for="(item, index) in getMyCompanyUsers" />
        </vs-select>
      </div>
      <div>
        <vs-button @click="fetchFilterLog"> Filtrele </vs-button>
      </div>
    </div>
    <DxDataGrid :data-source="getLogs" :show-row-lines="true" :show-borders="true" :column-auto-width="true"
      :word-wrap-enabled="true" :selected-row-keys="selectedItemKeys" @selection-changed="selectionChanged"
      :allow-column-resizing="true" column-resizing-mode="widget">
      <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
      <DxExport :enabled="true" :allow-export-selected-data="true" />
      <DxPaging :enabled="true" />
      <DxHeaderFilter :visible="true" />
      <DxFilterPanel :visible="true" />
      <DxEditing :allow-updating="false" :allow-adding="false" mode="cell" :allow-deleting="false" :use-icons="true" />
      <DxGroupPanel :visible="true" />
      <DxGrouping :auto-expand-all="false" />

      <DxColumn data-field="ID" caption="ID" :visible="false" />
      <DxColumn data-field="user" caption="Kullanıcı" alignment="left" cell-template="userFullName" />
      <DxColumn data-field="customerCaption" caption="Şirket" />
      <template #userFullName="{ data }">
        {{ data.data.user ? data.data.user.firstName : '' }} {{ data.data.user ? data.data.user.lastName : '' }}
      </template>
      <DxColumn data-field="platform" caption="Platform" alignment="left" />
      <DxColumn data-field="even1Date" caption="Başlangıç Tarih" :allow-editing="false" dataType="date"
        format="dd.MM.yyyy" />
      <DxColumn data-field="even1Date" caption="Başlangıç Saat" :allow-editing="false" dataType="date" format="HH:mm" />
      <DxColumn data-field="even2Date" caption="Bitiş Tarih" :allow-editing="false" dataType="date"
        format="dd.MM.yyyy" />
      <DxColumn data-field="even1Date" caption="Bitiş Saat" :allow-editing="false" dataType="date" format="HH:mm" />
      <DxColumn data-field="duration" caption="Geçirilen süre" :allow-editing="false" />
      <DxColumn data-field="pageName" caption="Konum" />
      <DxColumn data-field="traceId" caption="TraceId" alignment="left" />
    </DxDataGrid>
    <!-- <vs-table max-items="25" pagination :data="getLogs">
      <template slot="header">

      </template>
      <template slot="thead">
        <vs-th> Kullanıcı </vs-th>
        <vs-th> Platform </vs-th>
        <vs-th> Tarih </vs-th>
        <vs-th> Saat </vs-th>
        <vs-th> İlk Eylem </vs-th>
        <vs-th> Saat </vs-th>
        <vs-th> Son Eylem </vs-th>
        <vs-th> Konum </vs-th>
        <vs-th> TraceId </vs-th>
      </template>

      <template slot-scope="{ data }">
        <vs-tr :key="indextr" v-for="(tr, indextr) in data">
          <vs-td :data="data[indextr].user">
            {{ data[indextr].user ? data[indextr].user.firstName : '' }}
            {{ data[indextr].user ? data[indextr].user.lastName : '' }}
          </vs-td>
          <vs-td :data="data[indextr].platform">
            {{ data[indextr].platform }}
          </vs-td>
          <vs-td :data="data[indextr].even1Date">
            {{
              new Date(data[indextr].even1Date).toLocaleDateString("tr-TR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            }}
          </vs-td>
          <vs-td :data="data[indextr].even1Date">
            {{
              new Date(
                new Date(data[indextr].even1Date).getTime() - 3 * 60 * 60 * 1000
              ).toLocaleTimeString("tr-TR")
            }}
          </vs-td>
          <vs-td :data="data[indextr].event1">
            {{ data[indextr].event1 == "1" ? "Sayfa Açıldı" : "Sayfa Kapandı" }}
          </vs-td>
          <vs-td :data="data[indextr].even2Date">
            {{
              new Date(
                new Date(data[indextr].even2Date).getTime() - 3 * 60 * 60 * 1000
              ).toLocaleTimeString("tr-TR")
            }}
          </vs-td>
          <vs-td :data="data[indextr].event2">
            {{ data[indextr].event2 == "1" ? "Sayfa Açıldı" : "Sayfa Kapandı" }}
          </vs-td>
          <vs-td :data="data[indextr].pageName">
            {{ data[indextr].pageName }}
          </vs-td>
          <vs-td :data="data[indextr].traceId">
            {{ data[indextr].traceId }}
          </vs-td>
        </vs-tr>
      </template>
    </vs-table> -->
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import * as lang from "vuejs-datepicker/src/locale";
import "vue2-datepicker/locale/tr";
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import contextMenu from "../ui-elements/MixingMenu";
export default {
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      languages: lang,
      date: null,
      traceID: "",
      selectedUser: "",
      // dataSource: new DataSource({
      //   store: new ArrayStore({
      //     data: this.getLogs,
      //     key: "ID"
      //   })
      // }),
      selectedItemKeys: [],
      selectionChanged: data => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
    };
  },
  components: {
    DatePicker,
    DxDataGrid,
    DxColumn,
    DxPopup,
    DxExport,
    GrupPopup,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxPager,
    DxPaging,
    DxEditing
  },
  async mounted() {
    // await this.$store.dispatch("kullaniciTakipStore/getAllLog");
    await this.$store.dispatch("kullaniciTakipStore/getCompanyUsers");
    await this.$store.dispatch("signalRStore/listenLog");
  },
  computed: {
    ...mapGetters("kullaniciTakipStore", ["getLogs", "getMyCompanyUsers"]),
  },
  methods: {
    isDisabledDate(date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date > today;
    },
    fetchFilterLog() {
      // const [startDate, endDate] = this.date.split(",");

      const payload = {
        firstDate: this.date ? this.date[0] : null,
        secondDate: this.date ? this.date[1] : null,
        traceID: this.traceID || null,
        userID: this.selectedUser || null,
      };
      this.$store.dispatch("kullaniciTakipStore/getFilteredLog", payload);
    },
  },
};
</script>
