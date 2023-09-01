<template>
  <div>
    <div class="vx-row w-full">
      <div class="vx-col w-full lg:w-10/12" style="float: right"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="listele()"
        >Listele</vs-button>
      </div>
    </div>
    <div class="vx-row w-full" style="margin-top:10px">
      <div class="vx-col w-full">
        <DxDataGrid
          key-expr="ID"
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="false" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
            :use-icons="true"
          />
          <DxGroupPanel :visible="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxColumn
            data-field="RequestId"
            caption="İstek No"
            :allow-editing="false"
            :visible="false"
          />
          <DxColumn data-field="ProcessId" caption="Süreç No" :allow-editing="false" />

          <DxColumn data-field="satirlar[2].Value" caption="Personel" alignment="center" />
          <DxColumn data-field="satirlar[3].Value" caption="Bölüm" alignment="center" />
          <DxColumn data-field="satirlar[4].Value" caption="İzin Tİpi" alignment="center" />
          <DxColumn
            data-field="satirlar[5].Value"
            caption="İzne Çıkış Tarihi"
            alignment="center"
            data-type="datetime"
          />
          <DxColumn
            data-field="satirlar[6].Value"
            caption="İş Başı Tarihi"
            alignment="center"
            data-type="datetime"
          />
          <DxColumn data-field="satirlar[7].Value" caption="Gün Sayısı" alignment="center" />
          <DxColumn
            data-field="RequestDate.#text"
            caption="Talep Tarih"
            alignment="center"
            data-type="datetime"
          />
          <DxColumn
            data-field="IsSeen"
            caption="Durum"
            cell-template="statuTemplate"
            :allow-editing="false"
          />

          <template #statuTemplate="{ data }">
            <div class="flex flex-wrap">
              <p v-if="data.data.IsSeen=='false'">Görülmedi</p>
              <p v-if="data.data.IsSeen=='true'">Görüldü</p>
            </div>
          </template>
          <DxColumn data-field="Status.Description" caption="Açıklama" alignment="center" />

          <DxColumn caption="İşlemler" cell-template="settingTemplate" :width="110" />
          <template #settingTemplate="{ data }">
            <div class="flex flex-wrap">
              <vx-tooltip text="Cevapla">
                <vs-button
                  color="success"
                  radius
                  style="margin-left: 5px"
                  @click="detay(data)"
                  icon-pack="feather"
                  icon="icon-edit"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup class="holamundo" title="Talebi Cevapla" height="auto" :active.sync="popupActivo">
      <div class="vx-row w-full">
        <div class="vx-col w-full" style="float: right">
          <vs-textarea style="width: 100%" label="Açıklama" v-model="requestModel.aciklama" />
        </div>
      </div>
      <div class="vx-row w-full" style="margin-top:20px">
        <div class="vx-col w-full lg:w-6/12" style="float: right">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="success"
            @click="cevapla('ONAY')"
          >Onayla</vs-button>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            style="width: 100%; margin-top: 10px"
            color="danger"
            @click="cevapla('RED')"
          >Reddet</vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxEditing,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
  DxTotalItem,
  DxSummary
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxEditing,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    DxTotalItem,
    DxSummary,
    moment,
    notify,
    DataSource,
    ArrayStore
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      selectedRow: [],
      popupActivo: false,
      requestModel: {
        aciklama: ""
      }
    };
  },
  created() {
    this.listele();
  },
  methods: {
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      let request = {
        soapKey: "GetUserWaitingRequestsForProcess",
        soapText: "",
        metin1: "IzinSureci",
        metin2: "",
        metin3: "",
        metin4: "",
        metin5: "",
        metin6: "",
        metin7: "",
        metin8: "",
        metin9: ""
      };
      this.$vs.loading();
      this.$http
        .post("SoapAction/Post", request)
        .then(response => {
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });

            var satirlar =
              response.data.GetUserWaitingRequestsForProcessResponse
                .GetUserWaitingRequestsForProcessResult.Requests.ProcessRequest;

            if (satirlar.length > 1) {
              satirlar.forEach(or => {
                or.satirlar = or.Attributes.Attributes.ProcessAttribute;
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            } else {
              satirlar.satirlar =
                satirlar.Attributes.Attributes.ProcessAttribute;
              this.dataSource
                .store()
                .insert(satirlar)
                .then(() => this.dataSource.reload());
            }

            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: response.data.message,
              color: "danger",
              position: "top-center"
            });
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async detay(data) {
      this.requestModel.aciklama = "";
      this.selectedRow = data.data;
      this.popupActivo = true;
      //console.log(this.selectedRow);
    },
    async cevapla(tip) {
      // bu kısımda satır bilgisinde dönüş secenekleri yani RequestEventları geliyor Onay:5 Reddet:6
      if (this.requestModel.aciklama == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Açıklama Boş Olamaz !",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      if (tip == "ONAY") {
        let request = {
          soapKey: "ContinueProcessWithValidation",
          soapText: "",
          metin1: this.selectedRow.ProcessId,
          metin2: this.selectedRow.RequestId,
          metin3: "5",
          metin4: this.requestModel.aciklama,
          metin5: "",
          metin6: "",
          metin7: "",
          metin8: "",
          metin9: ""
        };
        this.$vs.loading();
        this.$http
          .post("SoapAction/Post", request)
          .then(response => {
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              this.popupActivo = false;
              this.listele();

              this.$vs.loading.close();
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center"
              });
            }
          })
          .catch(error => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
          });
      } else if (tip == "RED") {
        let request = {
          soapKey: "ContinueProcessWithValidation",
          soapText: "",
          metin1: this.selectedRow.ProcessId,
          metin2: this.selectedRow.RequestId,
          metin3: "6",
          metin4: this.requestModel.aciklama,
          metin5: "",
          metin6: "",
          metin7: "",
          metin8: "",
          metin9: ""
        };
        this.$vs.loading();
        this.$http
          .post("SoapAction/Post", request)
          .then(response => {
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              this.popupActivo = false;
              this.listele();

              this.$vs.loading.close();
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: response.data.message,
                color: "danger",
                position: "top-center"
              });
            }
          })
          .catch(error => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
          });
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Hata",
          iconPack: "feather",
          icon: "icon-alert-circle",
          color: "red"
        });
      }
    }
  }
};
</script>

<style>
</style>