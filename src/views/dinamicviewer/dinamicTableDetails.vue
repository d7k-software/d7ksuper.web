<template>
  <div style="width: 100%">
    <DxDataGrid
      :data-source="dataSource"
      :show-borders="true"
      :show-row-lines="true"
      :remote-operations="false"
      column-resizing-mode="widget"
      :column-min-width="50"
      :column-auto-width="true"
      :columns="columns"
    >
      <template #crmStatus="{ data }">
        <div class="flex flex-wrap">
          <div class="btn-group flex-1">
            <span
              v-if="data.data.SUREC_STATUSU == ' '"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-dark"></div>
              DEVAM EDİYOR
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '1'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>
              BAŞARILI
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '2'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>
              BAŞARISIZ
            </span>
            <span
              v-if="data.data.SUREC_STATUSU == '3'"
              class="flex items-center px-2 py-1 rounded"
            >
              <div class="h-3 w-3 rounded-full mr-2 bg-warning"></div>
              ERTELENDİ
            </span>
          </div>
        </div>
      </template>
      <template #crmTemplate="{ data }">
        <div v-if="data.data.SUREC_STATUSU == ' '">
          <div class="flex flex-wrap">
            <vs-chip color="primary">
              <vs-avatar
                icon-pack="feather"
                icon="icon-send"
                @click="endTask(data)"
              />
              <span>Sonlandır</span>
            </vs-chip>
          </div>
        </div>
      </template>
    </DxDataGrid>
    <vs-popup
      class="holamundo"
      title="SÜREÇ NASIL TAMAMLANDI?"
      :active.sync="taskEndPopup"
    >
      <div>
        <div class="vx-row p-5">
          <vs-button
            color="success"
            style="width: 100%"
            type="filled"
            @click="statusChanged('1')"
            >Başarılı</vs-button
          >
        </div>
        <div class="vx-row pr-5 pl-5 pb-5">
          <vs-button
            color="danger"
            style="width: 100%"
            type="filled"
            @click="statusChanged('2')"
            >Başarısız</vs-button
          >
        </div>
        <div class="vx-row pr-5 pl-5 pb-5">
          <vs-button
            color="warning"
            style="width: 100%"
            type="filled"
            @click="statusChanged('3')"
            >Ertelendi</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import { DxDataGrid, DxColumn } from "devextreme-vue/data-grid";

import DxButton from "devextreme-vue/button";

import ArrayStore from "devextreme/data/array_store";
import DataSource from "devextreme/data/data_source";
import { DxPopup } from "devextreme-vue/popup";

import notify from "devextreme/ui/notify";

export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxButton,
    DxPopup,
  },
  props: {
    templateData: {
      type: Object,
      default: () => {},
    },
    subData: "",
    columns: "",
    taskEndPopup: false,
    selectedEndTask: [],
  },
  data() {
    return {
      dataSource: this.getTasks(this.templateData.key),
    };
  },
  methods: {
    completedValue(rowData) {
      return rowData.Status === "Completed";
    },
    getTasks(key) {
      var dat = this.subData.filter((x) => x.REFTEXT02.trim() == key.trim());
      console.log(this.columns);
      return new DataSource({
        store: dat,
      });
    },
    endTask(endTask) {
      this.taskEndPopup = true;
      this.selectedEndTask = endTask.data;
    },
    async statusChanged(newStatus) {
      this.$vs.loading();

      var jsonmodel = {
        id: this.selectedEndTask.ID,
        sureC_STAT: newStatus,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "CrmSurecGuncelle",
        MacroName: "D7KSUP010",
        JsonParams: jsonconvert,
      };

      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "Evrak İşlenirken Hata Oluştu.!",
          acceptText: "Kapat",
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response.message,
          acceptText: "Kapat",
          accept: null,
        });
      } else {
        this.selectedEndTask.SUREC_STATUSU = newStatus;
        this.$vs.dialog({
          color: "success",
          title: "Başarılı",
          text: "İşlem Başarılı Bir Şekilde Gerçekleştirildi",
          acceptText: "Kapat",
          accept: null,
        });
      }
      this.taskEndPopup = false;
      this.$vs.loading.close();
    },
  },
};
</script>

<style scoped>
.dx-visibility-change-handler {
  max-width: 100% !important;
}
</style>
