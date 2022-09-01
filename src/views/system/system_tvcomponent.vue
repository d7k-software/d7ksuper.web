<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <vs-button
        style="margin-left: 5px; float: right"
        color="primary"
        type="filled"
        icon-pack="feather"
        icon="icon-plus"
        @click="popupAdd = true"
        >Yeni Komponent Ekle</vs-button
      >
      <vx-card class="mt-base">
        <DxDataGrid
          :data-source="tempQuerys"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :row-alternation-enabled="true"
          :column-min-width="50"
          :show-borders="true"
        >
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />

          <DxHeaderFilter :visible="true" />

          <DxColumn data-field="chartType" caption="Komponent Tipi" />
          <DxColumn data-field="chartDataUrl" caption="Data URL" />
          <DxColumn data-field="title" caption="Başlık" />
          <DxColumn data-field="chartRefreshTime" caption="Yenileme Zamanı" />
          <DxColumn caption="Row Başlangıç" data-field="rowStart" />
          <DxColumn caption="Row Bitiş" data-field="rowEnd" />
          <DxColumn caption="Col Başlangıç" data-field="colStart" />
          <DxColumn caption="Col Bitiş" data-field="colEnd" />

          <DxColumn
            caption="İşlem"
            :fixed="true"
            fixedPosition="right"
            cell-template="settingTemplate"
            :width="160"
          />
          <DxColumnFixing :enabled="true" />

          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Komponenti Sil">
                <vs-button
                  style="margin-left: 5px"
                  radius
                  color="danger"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                  @click="
                    () => {
                      popupDeletePage = true;
                      selectedComponent = data.data;
                    }
                  "
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>

          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
        </DxDataGrid>
      </vx-card>
    </div>
    <vs-popup
      class="holamundo"
      title="Yeni Komponent Ekle"
      :active.sync="popupAdd"
    >
      <vs-input
        label="Komponent Tipi"
        v-model="requestComponentModel.chartType"
        icon-no-border
        class="w-full"
      />
      <vs-input
        label="Data URL"
        v-model="requestComponentModel.chartDataUrl"
        icon-no-border
        class="w-full"
      />
      <vs-input
        label="Başlık"
        v-model="requestComponentModel.title"
        icon-no-border
        class="w-full"
      />
      <vs-input-number
        label="Yenileme Zamanı"
        v-model="requestComponentModel.chartRefreshTime"
        :step="20"
      />
      <div class="vx-row" style="margin-top: 2%">
        <div class="vx-col lg:w-6/12">
          <vs-input-number
            label="Row Başlangıç"
            v-model="requestComponentModel.rowStart"
            min="1"
            max="3"
            :step="1"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input-number
            label="Row Bitiş"
            v-model="requestComponentModel.rowEnd"
            min="1"
            max="3"
            :step="1"
            v-if="
              requestComponentModel.rowEnd >= requestComponentModel.rowStart
            "
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 2%">
        <div class="vx-col lg:w-6/12">
          <vs-input-number
            label="Col Başlangıç"
            v-model="requestComponentModel.colStart"
            min="1"
            max="3"
            :step="1"
          />
        </div>
        <div class="vx-col lg:w-6/12">
          <vs-input-number
            label="Col Bitiş"
            v-model="requestComponentModel.colEnd"
            min="1"
            max="3"
            v-if="
              requestComponentModel.colEnd >= requestComponentModel.colStart
            "
            :step="1"
          />
        </div>
      </div>
      <vs-button
        style="width: 100%; margin-top: 10px"
        color="success"
        type="border"
        @click="addComponent()"
        >Ekle</vs-button
      >
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="popupDeletePage"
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
            @click="deleteComponent()"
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
import services from "../../adminServices";
import vSelect from "vue-select";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxPager,
  DxPaging,
  DxColumnFixing,
  DxSearchPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxFilterBuilderPopup,
  DxScrolling,
} from "devextreme-vue/data-grid";
import notify from "devextreme/ui/notify";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxColumnFixing,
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
    "v-select": vSelect,
    notify,
  },
  data() {
    return {
      querys: [],
      tempQuerys: [],
      selectedPage: [],
      popupDeletePage: false,
      popupAdd: false,
      requestComponentModel: {
        TvPageId: this.$route.params.tvpageId,
        chartType: "",
        chartDataUrl: "",
        title: "",
        chartRefreshTime: 60,
        rowStart: 1,
        rowEnd: 1,
        colStart: 1,
        colEnd: 1,
      },
    };
  },

  methods: {
    async addComponent() {
      if (
        this.requestComponentModel.rowStart >
          this.requestComponentModel.rowEnd ||
        this.requestComponentModel.colStart > this.requestComponentModel.colEnd
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Row veya Col başlangıcı bitişinden büyük olamaz ! ",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }

      if (
        this.requestComponentModel.TvPageId == undefined ||
        this.requestComponentModel.TvPageId == null
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Sayfa Bilgisi Kayıp Lütfen Sayfa Ekleme alanına geri dönün.",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      if (
        this.requestComponentModel.chartType == "" ||
        this.requestComponentModel.chartDataUrl == "" ||
        this.requestComponentModel.title == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Boş Alanları Lütfen Doldurun !",
          color: "danger",
          position: "bottom-center",
        });
        return;
      }
      await services
        .post("Tv/AddComponent", this.requestComponentModel, this)
        .then((response) => {
          notify("Ekleme işleminiz başarılı.", "success", 1500);
        });
      this.requestComponentModel.chartType = "";
      this.requestComponentModel.chartDataUrl = "";
      this.requestComponentModel.title = "";
      this.requestComponentModel.chartRefreshTime = 60;
      this.requestComponentModel.rowStart = 1;
      this.requestComponentModel.rowEnd = 1;
      this.requestComponentModel.colStart = 1;
      this.requestComponentModel.colEnd = 1;

      this.listeleFull();
      this.popupAdd = false;
    },
    async deleteComponent() {
      this.$vs.loading();
      await services.get(
        "Tv/DeleteComponent/" + this.selectedComponent.id,
        this
      );
      notify("Sayfa Başarıyla Silindi", "success", 1500);
      this.popupDeletePage = false;
      this.$vs.loading.close();
      this.listeleFull();
    },
    async listeleFull() {
      this.$vs.loading();
      var response = await services.get(
        "Tv/GetPageComponents/" + this.$route.params.tvpageId,
        this
      );
      this.tempQuerys = response;
      setTimeout(() => {
        this.$vs.loading.close();
      }, 3000);
    },
  },
  mounted() {
    this.listeleFull();
  },
};
</script>
