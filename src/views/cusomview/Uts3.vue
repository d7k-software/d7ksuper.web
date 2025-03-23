<template>
  <div class="flex flex-col overflow-hidden" style="margin: 0px; height: 100px;background-color: gray;">
    <!-- Ana kapsayıcı -->
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12"  >
    <!-- Tezgah Seçimi - Tezgahlar -->
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto;">
      <span>Tezgah</span>
    </div>
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto;" >
      <!-- vs-select yerleştirildi -->
      <vs-select
        :options="tezgahlar"
        autocomplete
        class="selectExample"
        searchable 
        loading 
        clearable 
        size = "medium"
        v-model="TBL0.Tezgah"
        style="width: 100%"
      >
        <vs-select-item
          :key="index"
          :value="item.KOD"
          :text="item.KOD"
          v-for="(item, index) in tezgahlar"
        />
      </vs-select>
    </div>
  </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-6/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div style="height: 500px; background-color: aqua;">
          <p>dfdsf</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {

  data() {
    return {
      kriterler1: {},
      user:null,
      TBL0: {
        Tezgah: []
      },
      tezgahlar: null,
    }
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    console.log(this.user);
    //this.getTezgahlar(this.user.erpUserName);
    this.getTezgahlar("ABB");
  },
  methods: {
    async getTezgahlar(x) {
      if (this.tezgahlar === null || this.tezgahlar.length === 0) {
        this.kriterler1 = {
          queryKey: "Uts3TezgahKontrol"
        };
        var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
        this.tezgahlar = JSON.parse(response.data.data.dataJson);
      }
      console.log(x);
      if (x !== null) {
        this.TBL0.Tezgah = this.tezgahlar.filter(
          s => s.KOD == x
        )[0].KOD;
      }
    }
  },


};
</script>

<style scoped>
.vx-col {
  margin: 0px;
  /* Sağdaki boşluğu azaltın */
  padding: 2px;
  /* Soldaki boşluğu azaltın */
}


</style>
