<template>
  <div>
    <vs-table max-items="25" pagination :data="getLogs">
      <template slot="header">
        <div class="flex w-full items-end justify-space-around mb-8">
          <div>
            <datepicker placeholder="Tarih Aralığı Seçini" v-model="date" format="DD/MM/YYYY" monday-first range
              :disabled-date="isDisabledDate" valueType="YYYY-MM-DDTHH:mm:ss.SSSZ" clearable></datepicker>
          </div>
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
    </vs-table>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
import * as lang from "vuejs-datepicker/src/locale";
import "vue2-datepicker/locale/tr";
import Datepicker from "vue2-datepicker";
export default {
  data() {
    return {
      languages: lang,
      date: null,
      traceID: "",
      selectedUser: "",
    };
  },
  components: {
    Datepicker,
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
