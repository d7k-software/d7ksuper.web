<template>
  <div>
    <div class="vx-row">
      <div
        class="vx-col sm:w-1/4 w-full mb-2"
        style="margin-top: -0.25% !important"
      >
        <br />

        
        <vs-select
         autocomplete
          class="selectExample w-full"
          label="Kontrol Noktası"
          v-model="req.checkPointId"
        >
          <vs-select-item
            :value="check.id"
            :text="check.counter"
            v-for="check in allcheck"
            :key="check.id"
          />
        </vs-select>
      </div>
      <div class="vx-col sm:w-1/2 w-full mb-2">
        <br />
        <vs-input
          class="w-full"
          label-placeholder="Soru Açıklaması"
          v-model="req.description"
        />
      </div>
      <div class="vx-col sm:w-1/4 w-full mb-2">
        <br />
        <br />
        <vs-button
          color="danger"
          style="margin-top: -1% !important; padding: 0.7rem 2rem !important"
          type="filled"
          @click="SaveCommand()"
          >Kaydet</vs-button
        >
      </div>
    </div>
    <vx-card class="mt-base">
      <DxDataGrid
        :data-source="allData"
        :remote-operations="false"
        :allow-column-reordering="true"
        :row-alternation-enabled="true"
        :show-borders="true"
          column-resizing-mode="widget"
          :column-min-width="50"
      >
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
        <DxHeaderFilter :visible="true" />
        <DxColumn data-field="checkPoint.counter" caption="Kontrol Noktası" />
        <DxColumn data-field="description" caption="Soru Açıklaması" />

        <DxColumn
          caption="İşlemler"
          cell-template="settingTemplate"
          :width="180"
        />
        <template #settingTemplate="{ data }">
          <div class="flex flex-wrap">
            <vx-tooltip text="Düzenle">
              <vs-button
                style="margin-left: 5px"
                radius
                color="primary"
                type="filled"
                icon-pack="feather"
                icon="icon-edit"
                @click="
                  () => {
                    popupActivo = true;
                    selectedQuestion = data.data;
                  }
                "
              ></vs-button>
            </vx-tooltip>
            <vx-tooltip text="Sil">
              <vs-button
                style="margin-left: 5px"
                radius
                color="danger"
                type="filled"
                icon-pack="feather"
                icon="icon-delete"
                @click="
                  () => {
                    //popupActivo = true;
                    popupDeleteQuestion = true;
                    selectedQuestion = data.data;
                  }
                "
              ></vs-button>
            </vx-tooltip>
          </div>
        </template>
        <DxGroupPanel :visible="true" />
        <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />
        <DxGrouping :auto-expand-all="true" />
        <DxPager
          :allowed-page-sizes="pageSizes"
          :show-page-size-selector="true"
        />
        <DxPaging :page-size="100" />
      </DxDataGrid>
    </vx-card>
    <vs-popup
      class="holamundo"
      title="Soru Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-select
        class="selectExample w-full"
        label="Kontrol Noktası"
        disabled
        v-model="selectedQuestion.checkPointId"
      >
        <vs-select-item
          :value="check.id"
          :text="check.counter"
          v-for="check in allcheck"
          :key="check.id"
        />
      </vs-select>
      <vs-input
        style="width: 100%"
        label="Soru Açıklaması"
        v-model="selectedQuestion.description"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="danger"
        type="border"
        @click="updateQuestion()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteQuestion"
      ><div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b> Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="deleteQuestion()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
export default {
  data() {
    return {
      popupDeleteQuestion: false,
      req: {
        checkPointId: "",
        description: "",
      },
      customers: [],
      allData: [],
      selectedQuestion: {},
      popupActivo: false,
      allcheck: [],
    };
  },
  components: {},
  methods: {
    async SaveCommand() {
      this.$vs.loading();
      //this.req.checkPointId = parseInt(this.req.checkPointId);
      var saveResponse = await this.$http.post(
        "v2/ProductionControl/CreateQuestion",
        this.req
      );

      this.$vs.loading.close();
      notify(
        "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.req.checkPoint = "";
      this.req.description = "";

      this.getData();
    },
    async getData() {
      var res = await this.$http.get("v2/ProductionControl/GetQuestions");
      this.allData = res.data;
    },
    async updateQuestion() {
      this.$vs.loading();
      this.selectedQuestion.checkPoint.id = parseInt(
        this.selectedQuestion.checkPoint.id
      );
      await this.$http.post(
        "v2/ProductionControl/UpdateQuestion",
        this.selectedQuestion
      );
      this.popupActivo = false;
      notify(
        "Güncelleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.getData();
      this.$vs.loading.close();
    },
    async deleteQuestion() {
      this.$vs.loading();
      await this.$http.get(
        `v2/ProductionControl/DeleteQuestion?Id=${this.selectedQuestion.id}`
      );
      notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.popupDeleteQuestion = false;
      this.getData();
      this.$vs.loading.close();
    },
    closePopup() {
      this.popupDeleteQuestion = false;
    },
    async getCheckPoints() {
      var res = await this.$http.get("v2/ProductionControl/GetCheckPoints");
      this.allcheck = res.data;
    },
  },
  created() {
    this.getData();
    this.getCheckPoints();
  },
  components: {
    DxDataGrid,
    DxColumn,
    DxGrouping,
    DxGroupPanel,
    DxPager,
    DxPaging,
    DxSearchPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxFilterBuilderPopup,
    DxScrolling,
  },
};
</script>
