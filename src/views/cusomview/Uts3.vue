<template>
  <div class="flex flex-col overflow-hidden" style="margin: 0px">
    <!-- Ana kapsayıcı -->
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <!-- Tezgah Seçimi - Tezgahlar -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
          Tezgah
        </div>
        <div class="vx-row w-full" style="margin-left: auto; margin-right: auto">
          <!-- vs-select yerleştirildi -->
          <vs-select ref="tezgahSelect" :options="tezgahlar" autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small" loading clearable v-model="TBL0.Tezgah" style="width: 100%" @change="TezgahSecimEvent">
            >
            <vs-select-item :key="index" :value="item.KOD" :text="item.KOD" v-for="(item, index) in tezgahlar" />
          </vs-select>
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <!-- Vardiya Seçimi - Vardiyalar -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
          Vardiya
        </div>
        <div class="vx-row w-full" style="margin-left: auto; margin-right: auto">
          <vs-select ref="vardiyaSelect" :options="vardiyalar" autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small" loading clearable v-model="TBL0.Vardiya" style="width: 100%">
            <vs-select-item :key="index" :value="item.KOD" :text="item.KOD" v-for="(item, index) in vardiyalar" />
          </vs-select>
        </div>
      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <!-- Operator Seçimi - Operatorler -->
        <div
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
          Operator
        </div>
        <div class="vx-row w-full" style="margin-left: auto; margin-right: auto">
          <vs-select ref="operatorSelect" :options="operatorler" autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small" loading clearable v-model="TBL0.Operator" style="width: 100%">
            <vs-select-item :key="index" :value="item.KOD" :text="item.KOD" v-for="(item, index) in operatorler" />
          </vs-select>
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-5/12"></div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnVardiyaBaslat" color="#EA5455" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Vardiya<br />Başlat
          </div>
        </vs-button>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnVardiyaBitir" color="#EA5455" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Vardiya<br />Bitir
          </div>
        </vs-button>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnDigerOperatorler" color="#7367F0" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Diğer<br />Operatörler
          </div>
        </vs-button>
      </div>
    </div>

    <div class="vx-row w-full mt-1" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 flex flex-wrap gap-1 justify-center p-1">

      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">

      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Mps Numarası
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-4/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Ürün Stok Kodu / Adı
        </div>

      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Vardiya<br />Üretim Miktarı
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          İş Emri<br /> Miktarı
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Üretilen<br /> Miktar
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Bakiye <br /> Miktar
        </div>
      </div>

    </div>
    <div class="vx-row w-full" :style="{
      'background-color': selectedOption1 ? '#DFDBE5' : '#F8F8F8'
    }" style="margin-left: auto; margin-right: auto ;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 ">
        <div class="vx-row w-full flex items-center justify-between"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; flex-wrap: nowrap; height: 100%;">
          <div
            class="flex flex-row items-center justify-start leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
            style="flex-shrink: 0;">
            MPS 1
          </div>
          <vs-checkbox class="vs-checkbox-lg" v-model="selectedOption1" label="Seçenek 1" value="option1"
            color="#7367F0" @change="handleCheckboxClick('option1')" />
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important;">
          <vs-input placeholder="" v-model="barcodeCode1" class="w-full" size="small" @keyup.enter="BarkodCikis(1)" />
        </vx-input-group>

        <div>

        </div>
      </div>


      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.MPSNO_1 }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.KOD_1 }} - {{ TBL1.AD_1 }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.VAR_URT_MIK_1 }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_1 }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.URT_MIK_1 }}
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_1 - TBL1.URT_MIK_1 }}
        </div>
      </div>
    </div>

    <div class="vx-row w-full" :style="{ 'background-color': selectedOption2 ? '#DFDBE5' : '#F8F8F8' }"
      style="margin-left: auto; margin-right: auto ;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 ">
        <div class="vx-row w-full flex items-center justify-between"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; flex-wrap: nowrap; height: 100%;">
          <div
            class="flex flex-row items-center justify-start leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
            style="flex-shrink: 0;">
            MPS 2
          </div>
          <vs-checkbox class="vs-checkbox-lg" v-model="selectedOption2" label="Seçenek 2" value="option2"
            color="#7367F0" @change="handleCheckboxClick('option2')" />
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important;">
          <vs-input placeholder="" v-model="barcodeCode2" class="w-full" size="small" @keyup.enter="BarkodCikis(2)" />
        </vx-input-group>

        <div>

        </div>
      </div>


      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.MPSNO_2 }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.KOD_2 }} - {{ TBL1.AD_2 }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.VAR_URT_MIK_2 }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_2 }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.URT_MIK_2 }}
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_2 - TBL1.URT_MIK_2 }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import notify from 'devextreme/ui/notify';
export default {
  data() {
    return {
      lastSelectedValue: null, // genel amaçlı kullanım
      kriterler1: {},
      user: null,
      barcodeCode1: "",
      barcodeCode2: "",
      selectedOption1: null,
      selectedOption2: null,
      option1: "option1",
      option2: "option2",
      TBL0: {
        Tezgah: null,
        Vardiya: null,
        Operator: null,
      },
      TBL1: {
        MPSNO_1: "",
        KOD_1: "",
        AD_1: "",
        OPR_KOD_1: "",
        MPS_MIK_1: 0,
        URT_MIK_1: 0,
        VAR_URT_MIK_1: 0,
        BAK_MIK_1: 0,
        HATA_MESAJI_1: "",

        MPSNO_2: "",
        KOD_2: "",
        AD_2: "",
        OPR_KOD_2: "",
        MPS_MIK_2: 0,
        URT_MIK_2: 0,
        VAR_URT_MIK_2: 0,
        BAK_MIK_2: 0,
        HATA_MESAJI_2: "",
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
  mounted() { },
  methods: {
    async clearTBL1() {
      this.TBL1 = {
        MPSNO_1: "",
        KOD_1: "",
        AD_1: "",
        OPR_KOD_1: "",
        MPS_MIK_1: 0,
        URT_MIK_1: 0,
        VAR_URT_MIK_1: 0,
        BAK_MIK_1: 0,
        HATA_MESAJI_1: "",

        MPSNO_2: "",
        KOD_2: "",
        AD_2: "",
        OPR_KOD_2: "",
        MPS_MIK_2: 0,
        URT_MIK_2: 0,
        VAR_URT_MIK_2: 0,
        BAK_MIK_2: 0,
        HATA_MESAJI_2: "",
      };
    },

    async TezgahSecimEvent(value) {
      if (this.lastSelectedValue !== value) {
        this.lastSelectedValue = value;
        this.EkranVerileriniGetir(value);
      }
    },
    async handleCheckboxClick(selectedValue) {
      if (selectedValue === 'option1') {
        this.selectedOption2 = null;
      } else if (selectedValue === 'option2') {
        this.selectedOption1 = null;
      }
    },
    async EkranVerileriniGetir(tezgah) {
      this.$vs.loading();
      this.clearTBL1();
      this.kriterler1 = {
        metin1: tezgah,
        queryKey: "Uts3CalisanMpsler"
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var result = JSON.parse(response.data.data.dataJson);
        console.log(result);
        if (result.length > 0) {

          result.forEach(row => {
            const ekranSira = row.EKRANSIRA; // Her satırdaki EKRANSIRA değeri
            const suffix = ekranSira === 1 ? '_1' : '_2'; // EKRANSIRA'ya göre suffix belirle

            // Dinamik olarak alanları atama
            this.TBL1[`MPSNO${suffix}`] = row.MPSNO.trim();
            this.TBL1[`KOD${suffix}`] = row.KOD.trim();
            this.TBL1[`AD${suffix}`] = row.AD.trim();
            this.TBL1[`OPR_KOD${suffix}`] = row.OPR_KOD.trim();
            this.TBL1[`MPS_MIK${suffix}`] = row.MPS_MIK;
            this.TBL1[`URT_MIK${suffix}`] = row.URT_MIK;
            this.TBL1[`VAR_URT_MIK${suffix}`] = row.VAR_URT_MIK;
          });
        } else {
          // Eğer gelen veri boşsa
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Veri bulunamadı.",
            color: "red",
            position: "top-center"
          });
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center"
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },
    async BarkodCikis(x) {

      var barkod = x == 1 ? this.barcodeCode1 : this.barcodeCode2;
      this.GetIsEmriTek(barkod, x);
      this.barcodeCode1 = "";
      this.barcodeCode2 = "";

    },
    async GetIsEmriTek(barkod, x) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: barkod,
        queryKey: "Uts3MpsKontrol"
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var result = JSON.parse(response.data.data.dataJson);

        if (result.length > 0) {
          if (result[0].HATA_MESAJI.trim() !== "") {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: result[0].HATA_MESAJI.trim(),
              color: "red",
              position: "top-center"
            });
          } else {
            if (x == 1) {
              this.TBL1.MPSNO_1 = result[0].MPSNO.trim();
              this.TBL1.KOD_1 = result[0].KOD.trim();
              this.TBL1.AD_1 = result[0].AD.trim();
              this.TBL1.OPR_KOD_1 = result[0].OPR_KOD.trim();
              this.TBL1.MPS_MIK_1 = result[0].MPS_MIK;
              this.TBL1.URT_MIK_1 = result[0].URT_MIK;
              this.TBL1.VAR_URT_MIK_1 = result[0].VAR_URT_MIK;
              this.TBL1.HATA_MESAJI_1 = result[0].HATA_MESAJI.trim();
              this.selectedOption1 = true;
              this.selectedOption2 = false;
            } else {
              this.TBL1.MPSNO_2 = result[0].MPSNO.trim();
              this.TBL1.KOD_2 = result[0].KOD.trim();
              this.TBL1.AD_2 = result[0].AD.trim();
              this.TBL1.OPR_KOD_2 = result[0].OPR_KOD.trim();
              this.TBL1.MPS_MIK_2 = result[0].MPS_MIK;
              this.TBL1.URT_MIK_2 = result[0].URT_MIK;
              this.TBL1.VAR_URT_MIK_2 = result[0].VAR_URT_MIK;
              this.TBL1.HATA_MESAJI_2 = result[0].HATA_MESAJI.trim();
              this.selectedOption2 = true;
              this.selectedOption1 = false;
            }
          }
        } else {
          // Eğer gelen veri boşsa
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Veri bulunamadı.",
            color: "red",
            position: "top-center"
          });
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center"
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },

    async btnVardiyaBaslat() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    async btnVardiyaBitir() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    async btnDigerOperatorler() {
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


  },
};
</script>

<style scoped>
.vx-col {
  margin: 0px;
  padding: 2px;
}
</style>
