<template>
  <div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Sayım Adı</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-input
          class="inputx"
          placeholder="Sayım Adı"
          v-model="request.name"
        />
      </div>
    </div>
    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Başlangıç Zamanı</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <flat-pickr
          :config="configdateTimePicker"
          v-model="request.startTimeX"
          placeholder="Başlangıç Zamanı"
        />
      </div>
    </div>

    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Bitiş Zamanı</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <flat-pickr
          :config="configdateTimePicker"
          v-model="request.endTimeX"
          placeholder="Bitiş Zamanı"
        />
      </div>
    </div>

    <div class="vx-row mb-6">
      <div class="vx-col sm:w-1/3 w-full">
        <span>Kör Sayım</span>
      </div>
      <div class="vx-col sm:w-2/3 w-full">
        <vs-checkbox v-model="request.isVisible">Aktif</vs-checkbox>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col sm:w-2/3 w-full ml-auto">
        <vs-button class="mr-3 mb-2" width="100%" @click="createCounting()"
          >Sayımı Oluştur</vs-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import { Turkish } from "flatpickr/dist/l10n/tr.js";

export default {
  data() {
    return {
      datetime: null,
      configdateTimePicker: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        locale: Turkish,
      },
      request: {
        name: "",
        startTimeX: null,
        endTimeX: null,
        startTime: null,
        endTime: null,
        isVisible: false,
      },
    };
  },
  components: {
    flatPickr,
  },
  methods: {
    async createCounting() {
      this.$vs.loading();

      this.request.startTime = new Date(this.request.startTimeX).toJSON();
      this.request.endTime = new Date(this.request.endTimeX).toJSON();

      var response = await this.$http.post(
        "v2/Counting/CreateCounting",
        this.request
      );

      this.clearData();

      setTimeout(() => {
        this.$vs.loading.close();
      }, 0);

      notify(
        "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        1000
      );
    },
    clearData() {
      this.request.name = "";
      this.request.startTimeX = null;
      this.request.endTimeX = null;
      this.request.startTime = null;
      this.request.endTime = null;
      this.request.isVisible = false;
    },
  },
};
</script>
