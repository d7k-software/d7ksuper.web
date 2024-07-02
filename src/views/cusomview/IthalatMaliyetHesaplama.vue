<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3" style="color:red">Kilo G.W.</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number" v-model="giris.kilogw"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3">Ürün Kilosu</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3" style="color:red">Ürün Birim Kıymeti</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number" v-model="giris.urunBirimKiymeti"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3" style="color:red">Ürün Koli İçi Adet</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number" v-model="giris.koliIcAdet"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3" style="color:red">Koli CBM</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number" v-model="giris.koliCbm"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3">Koli Adeti</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number"></vs-input>
          </div>
        </div>
        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3">Ürün Adeti</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-input class="w-full" type="number"></vs-input>
          </div>
        </div>

        <hr class="mt-2" />
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-6/12 mt-3">Konteynır Seçimi</div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-select autocomplete class="w-full">
              <vs-select-item :value="20" text="20" />
              <vs-select-item :value="28" text="28" />
              <vs-select-item :value="68" text="68" />
            </vs-select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["url", "comp"],
  data() {
    return {
      giris: {
        kilogw: 0,
        urunBirimKiymeti: 0,
        koliIcAdet: 0,
        koliCbm: 0
      }
    };
  }
};
</script>

<style>
</style>