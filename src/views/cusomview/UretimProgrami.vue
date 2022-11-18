<template>
  <div class="home">
    <Calendar :events="events" />
  </div>
</template>

<script>
export default {
  name: "Home",
  components: {
    Calendar: () => import("./calendar/components/calendar"),
  },
  data: () => ({
    events: [],
    type: ["info", "warning", "error"],
  }),
  mounted() {
    const data = this.$moment().clone();
    this.events = [
      { id: 1, name: "Sipariş No Firma Adı", type: this.random(), date: data },
      { id: 2, name: "Event 2", type: this.random(), date: data },
    ];
  },
  methods: {
    random() {
      return this.type[Math.floor(Math.random() * this.type.length)];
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