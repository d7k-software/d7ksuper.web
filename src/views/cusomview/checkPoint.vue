<template>
  <div>
    <div class="vx-row">
      <div class="vx-col sm:w-1/4 w-full mb-2">
        <br />
        <vs-input
          class="w-full"
          label-placeholder="Kontrol Noktası Adı"
          v-model="req.counter"
        />
      </div>
      <div class="vx-col sm:w-1/5 w-full mb-2">
        <br />
        <vs-input
          class="w-full"
          type="number"
          label-placeholder="Puanı"
          v-model="req.point"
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
        <DxColumn data-field="counter" caption="Kontrol Noktaları" />
        <DxColumn data-field="point" caption="Puan" />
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
                    selectedCheckPoint = data.data;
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
                    popupDeleteCheckPoint = true;
                    selectedCheckPoint = data.data;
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
      title="Kontrol Noktası Düzenle"
      height="auto"
      :active.sync="popupActivo"
    >
      <vs-input
        style="width: 100%"
        label="Kontrol Noktası"
        v-model="selectedCheckPoint.counter"
      />
      <vs-input
        style="width: 100%"
        type="number"
        label="Puanı"
        v-model="selectedCheckPoint.point"
      />
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="danger"
        type="border"
        @click="updateCheckPoint()"
        >Güncelle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeleteCheckPoint"
    >
    <div class="text" style=" margin:5% !important;"> 
      <p style="text-align:center !important;"> <b>  Silme İşlemi Yapmak İstediğinize Emin Misiniz?</b></p></div>

      <div class="vx-row" style=" margin:5% !important;"> 
        <div class="vx-col sm:w-1/2 w-full"  >
          <vs-button            
            color="success"
            type="border"
            class="w-full"
            @click="deleteCheckPoint()"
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
   props: ["url", "comp"],
  data() {
    return {
      popupDeleteCheckPoint: false,
      req: {
        counter: "",
        point: "",
      },
      customers: [],
      allData: [],
      selectedCheckPoint: {},
      popupActivo: false,
    };
  },
  components: {},
  methods: {
    async SaveCommand() {
      this.$vs.loading();
      this.req.point = parseInt(this.req.point);
      console.log(this.req);

      var saveResponse = await this.$http.post(
        "v2/ProductionControl/CreateCheckPoint",
        this.req
      );
      notify(
        "Ekleme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.req.checkPoint = "";
      this.req.point = "";

      this.getData();
      this.$vs.loading.close();
    },
    async getData() {
      var res = await this.$http.get("v2/ProductionControl/GetCheckPoints");
      this.allData = res.data;
    },
    async updateCheckPoint() {
      this.$vs.loading();
      this.selectedCheckPoint.point = parseInt(this.selectedCheckPoint.point);
      await this.$http.post(
        "v2/ProductionControl/UpdateCheckPoint",
        this.selectedCheckPoint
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
    async deleteCheckPoint() {
       this.$vs.loading();
      await this.$http.get(`v2/ProductionControl/DeleteCheckPoint?Id=${this.selectedCheckPoint.id}`);
       notify(
        "Silme İşlemi Başarılı Bir Şekilde Gerçekleştirildi",
        "success",
        600
      );
      this.popupDeleteCheckPoint=false;
      this.getData();
      this.$vs.loading.close();
    },
    closePopup(){
      this.popupDeleteCheckPoint=false;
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
