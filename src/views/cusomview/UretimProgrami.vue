<template>
  <div>
    <div class="vx-row" style="margin: 0">
      <div
        class="vx-col w-full"
        style="
          height: %100px;
          padding-left: 3px;
          padding-right: 3px;
          float: right !important;
        "
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="lg:w-2/12 sm:w-2/12 md:w-2/12"
          style="height: %100px; float: right !important"
          @click="programiGetir"
        >
          Yenile</vs-button
        >
      </div>
    </div>
    <div class="home">
      <Calendar :events="events" />
    </div>
  </div>
</template>

<script>
import moment from "moment";
export default {
  name: "Home",
  components: {
    Calendar: () => import("./calendar/components/calendar"),
    moment,
  },
  data: () => ({
    events: [],
    gelenData: [],
    type: ["info", "warning", "error"],
  }),
  mounted() {
    const data = this.$moment().clone();
    // console.log(data);
    // this.events = [
    //   { id: 1, name: "Sipariş No Firma Adı", type: this.random(), date: data },
    //   { id: 2, name: "Event 2", type: this.random(), date: data },
    // ];
  },
  created() {
    this.programiGetir();
  },
  methods: {
    random() {
      return this.type[Math.floor(Math.random() * this.type.length)];
    },
    async programiGetir() {
      this.$vs.loading();
      this.events = [];
      this.gelenData = [];
      this.kriterler1 = {
        metin1: "",
        queryKey: "UretimProgramiTakvimiGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          if (response.status == 200) {
            this.gelenData = JSON.parse(response.data.data.dataJson);
            this.gelenData.forEach((or) => {
              const reqItem = {
                name: or.EVRAKNO + " - " + or.MUSTERI_AD,
                type: this.random(),
                date: moment(or.SEVK_TARIH, "DD/MM/YYYY"),
              };
              this.events.push(reqItem);
            });
          }
        });
      this.$vs.loading.close();
    },
    add() {
      const data = this.$moment().clone();
      const maxId = Math.max(...this.events.map((item) => item.id)) + 1;
      this.events.push({
        id: maxId,
        name: "Event " + maxId,
        type: this.random(),
        date: data.clone().add(maxId - 10, "day"),
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.home {
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 0 0 0 0;
  // align-items: center;
  background-color: #f5f5f5;
}
</style>