<template>
  <div class="vx-row">
    <div class="vx-col w-full">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-9/12"></div>
        <div class="vx-col w-full lg:w-3/12">
          <vs-button
            color="success"
            class="w-full"
            icon-pack="feather"
            icon="icon-upload"
            @click="evrakSelect()"
            >Evrak Yükle
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="dataSource"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="false"
            column-resizing-mode="widget"
            height="65vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />

            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumnFixing :enabled="true" />

            <DxColumn data-field="dosyaAdi" caption="Dosya Adı" :width="220" />
            <DxColumn
              :width="150"
              data-field="dosyaTarihi"
              caption="Tarih"
              data-type="datetime"
              format="dd/MM/yyyy HH:mm"
            />
            <DxColumn data-field="link" caption="Link" />
            <DxColumn
              :width="220"
              caption="Link Aç"
              cellTemplate="linkTemplate"
              :visible="true"
            ></DxColumn>
            <template #linkTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full lg:w-6/12">
                  <vs-button
                    color="success"
                    size="small"
                    class="w-full"
                    icon-pack="feather"
                    icon="icon-send"
                    @click="evrakAc(data.data)"
                    >Aç
                  </vs-button>
                </div>
                <div class="vx-col w-full lg:w-6/12">
                  <vs-button
                    color="danger"
                    size="small"
                    class="w-full"
                    icon-pack="feather"
                    icon="icon-trash"
                    @click="evrakSil(data.data)"
                    >Sil
                  </vs-button>
                </div>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";

import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  props: ["evrakNo", "componentName"],
  components: {
    DataSource,
    ArrayStore,
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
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
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      pageSizes: [20, 50, 100, 500],
    };
  },
  created() {
    this.getDocument();
  },
  methods: {
    async evrakAc(satir) {
      window.open(satir.link, "_blank");
    },
    async getDocument() {
      this.$vs.loading();
      var request = {
        folderPath: this.componentName,
        docNo: this.evrakNo,
      };
      await this.$http
        .post("v2/image/ListDocumentsForward", request)
        .then((response) => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = response.data;
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.dataSource.reload();
          }
        })
        .catch((er) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=" + this.componentName + this.evrakNo
      );
      return response.data[0];
    },
    async evrakSelect() {
      const input = document.createElement("input");
      input.type = "file";
      var sayac = await this.sayac();
      input.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        this.$vs.loading();

        // Klasör ve dosya adı isteğe göre:
        const folderPath = this.componentName; // ör: "ProductImages"

        // FormData ile API'ye gönder
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folderPath", folderPath);
        formData.append("fileName", this.evrakNo + sayac);
        formData.append("DocNo", this.evrakNo);

        try {
          const response = await this.$http.post(
            "v2/image/DocumentImage",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );

          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Dosya Başarılı Şekilde Yüklendi..!",
            color: "success",
            position: "top-center",
          });
          await this.getDocument();
        } catch (err) {
          // Hata
          this.$vs.loading.close();
          this.$message && this.$message.error
            ? this.$message.error("Yükleme başarısız!")
            : alert("Yükleme başarısız!");
        }
      };

      input.click();
    },
    async evrakSil(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Döküman Sil`,
        text: "Dökümanı Silmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var request = {
            folderPath: this.componentName + "/" + this.evrakNo,
            fileName: satir.dosyaAdi,
          };
          await this.$http
            .post("v2/image/DeleteImageForward", request)
            .then((response) => {
              if (response.status == 200) {
                this.$vs.loading.close();
                this.getDocument();
              }
            })
            .catch((er) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: er.response.data.Message,
                color: "red",
                position: "top-center",
              });
            });
          this.$vs.loading.close();
        },
      });
    },
  },
};
</script>

<style></style>
