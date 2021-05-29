<template>
  <div>
    <div class="vx-row">
      <div class="vx-col sm:w-1/4 w-full mb-2">
        <br />
        
        <vs-select
        class="selectExample w-full"
        label="Kontrol Noktası"
        v-model="req.checkPoint"
      >
        <!-- <vs-select-item
          :value="user.id"
          :text="user.email"
          v-for="user in users"
          :key="user.id"
        /> -->
      </vs-select>
      </div>
      <div class="vx-col sm:w-1/5 w-full mb-2">
        <br />
        <vs-input
          class="w-full"
         
          label-placeholder="Soru Açıklaması"
          v-model="req.question"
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
      >
        <DxFilterRow :visible="true" />
        <DxFilterPanel :visible="true" />
        <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
        <DxHeaderFilter :visible="true" />
        <DxColumn data-field="checkPoint" caption="Kontrol Noktası" />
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
      title="Tezgah Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-dropdown
        style="width: 100%"
        label="Kontrol Noktası"
        v-model="req.checkPoint"
      />
      <vs-input
        style="width: 100%"
        label="Soru Açıklaması"
        v-model="selectedQuestion.question"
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
    ><div class="text" style=" margin:5% !important;"> 
      <p style="text-align:center !important;"> <b>  Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b></p></div>

      <div class="vx-row" style=" margin:5% !important;"> 
        <div class="vx-col sm:w-1/2 w-full"  >
          <vs-button            
            color="success"
            type="border"
            class="w-full"
            @click="deleteBench()"
            >Evet</vs-button
          >
         
        </div>
        <div class="vx-col sm:w-1/2 w-full" >        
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
        checkPoint: "",
        description: "",
        
      },
      customers: [],
      allData: [],
      selectedQuestion: {},
      popupActivo: false,
    };
  },
  components: {},
  methods: {
    async SaveCommand() {
      this.$vs.loading();
      this.req.question = parseInt(this.req.question);
      console.log(this.req);

      var saveResponse = await this.$http.post(
        "v2/ProductionControl/CreateQuestion",
        this.req
      );
      notify(
        "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.req.checkPoint = "";
      this.req.question = "";

      this.getData();
      this.$vs.loading.close();
    },
    async getData() {
      var res = await this.$http.get("v2/ProductionControl/GetQuestions");
      this.allData = res.data;
    },
    async updateBench() {
      this.$vs.loading();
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
    async deleteBench() {
       this.$vs.loading();
      await this.$http.get(`v2/ProductionControl/DeleteQuestion?Id=${this.selectedQuestion.id}`);
       notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.popupDeleteQuestion=false;
      this.getData();
      this.$vs.loading.close();
    },
    closePopup(){
      this.popupDeleteQuestion=false;
    }
  },
  created() {
    this.getData();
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
