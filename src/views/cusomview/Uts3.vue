<template>
  <div class="flex flex-col overflow-hidden" style="margin: 0px">
    <!-- Ana kapsayıcı -->
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <!-- Tezgah Seçimi - Tezgahlar -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;"
        >
          Tezgah
        </div>
        <div
          class="vx-row w-full"
          style="margin-left: auto; margin-right: auto"
        >
          <!-- vs-select yerleştirildi -->
          <vs-select
            ref="tezgahSelect"
            :options="tezgahlar"
            autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small"
            loading
            clearable
            v-model="TBL0.Tezgah"
            style="width: 100%"
            @blur="handleTezgahDegerKontrol"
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
        <!-- Vardiya Seçimi - Vardiyalar -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;"
        >
          Vardiya
        </div>
        <div
          class="vx-row w-full"
          style="margin-left: auto; margin-right: auto"
        >
          <vs-select
            ref="vardiyaSelect"
            :options="vardiyalar"
            autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small"
            loading
            clearable
            v-model="TBL0.Vardiya"
            style="width: 100%"
            @blur="handleVardiyaDegerKontrol"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in vardiyalar"
            />
          </vs-select>
        </div>
      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <!-- Operator Seçimi - Operatorler -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;"
        >
          Operator
        </div>
        <div
          class="vx-row w-full"
          style="margin-left: auto; margin-right: auto"
        >
          <vs-select
            ref="operatorSelect"
            :options="operatorler"
            autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small"
            loading
            clearable
            v-model="TBL0.Operator"
            style="width: 100%"
            @blur="handleOperatorDegerKontrol"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in operatorler"
            />
          </vs-select>
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-5/12"></div>

      <!-- 5. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <vs-button
          block
          @click="btnVardiyaBaslat"
          color="#EA5455"
          class="w-full h-full px-1 py-1"
        >
        <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          >
            Vardiya<br />Başlat
          </div>
        </vs-button>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <vs-button
          block
          @click="btnVardiyaBitir"
          color="#EA5455"
          class="w-full h-full px-1 py-1"
        >
        <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          >
            Vardiya<br />Bitir
          </div>
        </vs-button>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <vs-button
          block
          @click="btnDigerOperatorler"
          color="#7367F0"
          class="w-full h-full px-1 py-1"
        >
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          >
            Diğer<br />Operatörler
          </div>
        </vs-button>
      </div>
    </div>

    <div class="vx-row w-full mt-1" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;">

      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;">

      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Mps Numarası
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-4/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Ürün Stok Kodu / Adı
        </div>

      </div>

      <!-- 5. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;"
      >
      <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Vardiya<br />Üretim Miktarı
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;"
      >
      <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Toplam<br /> Üretim Miktarı
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;"
      >
      <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Üretilen<br /> Miktar
        </div>
      </div>

      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1" style="background-color: antiquewhite;"
      >
      <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          Bakiye <br /> Miktar
        </div>
      </div>
      
    </div>
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;"
        >
          MPS 1
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">

      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">

      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-5/12"></div>

      <!-- 5. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >

      </div>

      <!-- 6. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >

      </div>

      <!-- 7. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      kriterler1: {},
      user: null,
      TBL0: {
        Tezgah: null,
        Vardiya: null,
        Operator: null,
      },
      tezgahlar: null,
      vardiyalar: null,
      operatorler: null,
    };
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.getTezgahlar(this.user.erpUserName);
    this.getVardiyalar(null);
    this.getOperatorler(null);
  },
  mounted() {},
  methods: {
    btnVardiyaBaslat() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    btnVardiyaBitir() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    btnDigerOperatorler() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    async getTezgahlar(userName) {
      if (!this.tezgahlar || !this.tezgahlar.length) {
        this.kriterler1 = { queryKey: "Uts3TezgahKontrol" };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.tezgahlar = JSON.parse(response.data.data.dataJson);
      }
      if (userName && this.tezgahlar && this.tezgahlar.length) {
        const defaultTezgah = this.tezgahlar.find(
          (t) => t.KOD.trim() === userName.trim()
        );
        if (defaultTezgah) {
          this.TBL0.Tezgah = defaultTezgah.KOD;
        }
      }
    },
    handleTezgahDegerKontrol() {
      const refComp = this.$refs.tezgahSelect;
      if (!refComp || !refComp.$el) return;

      const inputEl = refComp.$el.querySelector("input");
      if (!inputEl) return;

      const yazilanDeger = inputEl.value.trim();
      if (!yazilanDeger) return;

      const eslesen = this.tezgahlar.find(
        (item) => item.KOD.trim().toLowerCase() === yazilanDeger.toLowerCase()
      );

      if (eslesen) {
        this.TBL0.Tezgah = eslesen.KOD;

        this.$nextTick(() => {
          refComp.$emit("input", this.TBL0.Tezgah);
          refComp.$emit("change", this.TBL0.Tezgah);
        });
      } else {
        this.TBL0.Tezgah = null;
        this.$nextTick(() => {
          refComp.$emit("input", null);
          refComp.$emit("change", null);
        });
      }
    },
    async getVardiyalar(x) {
      if (!this.vardiyalar || !this.vardiyalar.length) {
        this.kriterler1 = { queryKey: "Uts3VardiyaKontrol" };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.vardiyalar = JSON.parse(response.data.data.dataJson);
      }
      if (x && this.vardiyalar && this.vardiyalar.length) {
        const defaultVardiya = this.vardiyalar.find(
          (t) => t.KOD.trim() === x.trim()
        );
        if (defaultVardiya) {
          this.TBL0.Vardiya = defaultVardiya.KOD;
        }
      }
    },
    handleVardiyaDegerKontrol() {
      const refComp = this.$refs.vardiyaSelect;
      if (!refComp || !refComp.$el) return;

      const inputEl = refComp.$el.querySelector("input");
      if (!inputEl) return;

      const yazilanDeger = inputEl.value.trim();
      if (!yazilanDeger) return;

      const eslesen = this.vardiyalar.find(
        (item) => item.KOD.trim().toLowerCase() === yazilanDeger.toLowerCase()
      );

      if (eslesen) {
        this.TBL0.Vardiya = eslesen.KOD;
        this.$nextTick(() => {
          refComp.$emit("input", this.TBL0.Vardiya);
          refComp.$emit("change", this.TBL0.Vardiya);
        });
      } else {
        this.TBL0.Vardiya = null;
        this.$nextTick(() => {
          refComp.$emit("input", null);
          refComp.$emit("change", null);
        });
      }
    },

    async getOperatorler(x) {
      if (!this.operatorler || !this.operatorler.length) {
        this.kriterler1 = { queryKey: "Uts3OperatorKontrol" };
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.operatorler = JSON.parse(response.data.data.dataJson);
      }

      if (x && this.operatorler && this.operatorler.length) {
        const defaultOperator = this.operatorler.find(
          (op) => op.KOD.trim() === x.trim()
        );
        if (defaultOperator) {
          this.TBL0.Operator = defaultOperator.KOD;
        }
      }
    },
    handleOperatorDegerKontrol() {
      const refComp = this.$refs.operatorSelect;
      if (!refComp || !refComp.$el) return;

      const inputEl = refComp.$el.querySelector("input");
      if (!inputEl) return;

      const yazilanDeger = inputEl.value.trim();
      if (!yazilanDeger) return;

      const eslesen = this.operatorler.find(
        (op) => op.KOD.trim().toLowerCase() === yazilanDeger.toLowerCase()
      );
      if (eslesen) {
        this.TBL0.Operator = eslesen.KOD;
      } else {
        this.TBL0.Operator = null;
      }
    },
  },
};
</script>

<style scoped>
.vx-col {
  margin: 0px;
  padding: 2px;
}
</style>
