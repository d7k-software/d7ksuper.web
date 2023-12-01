<template>
  <div>
    <div class="vx-row" style="margin: 0">
      <div class="vx-col w-full lg:w-8/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          style="margin-top: 20px"
          color="orange"
          icon="icon-plus"
          icon-pack="feather"
          class="w-full"
          @click="satirEkle()"
        >Ekle</vs-button>
      </div>

      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="listele()"
        >Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 15px !important">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="true" />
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

          <DxColumn data-field="ID" caption="ID" :visible="false" />
          <DxColumn width="160px" data-field="EVRAKNO" caption="Evrak No" alignment="left" />
          <DxColumn
            width="170px"
            data-field="TARIH"
            caption="Tarih"
            alignment="left"
            data-type="date"
            format="yyyy/MM/dd"
          />
          <DxColumn
            width="170px"
            data-field="SAAT"
            caption="Saat"
            data-type="time"
            format="HH:mm"
            alignment="left"
          />

          <DxColumn data-field="ACIKLAMA" caption="Açıklama" alignment="left" />

          <DxColumn
            :fixed="true"
            width="200px"
            fixedPosition="right"
            caption="İşlemler"
            alignment="left"
            cell-template="duzenleSatir"
          />
          <template #duzenleSatir="{ data }">
            <div class="vx-row" style="margin: auto; width: 120px; float: left">
              <vx-tooltip text="Düzenle" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="center"
                  color="warning"
                  @click="satirDuzenle(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-settings"
                ></vs-button>
              </vx-tooltip>
              <!-- SATİR İPTAL -->
              <vx-tooltip text="Sil" style="margin-left: 5px; margin-right: 5px">
                <vs-button
                  radius
                  size="small"
                  alignment="cener"
                  color="danger"
                  @click="satirSil(data.data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-trash"
                ></vs-button>
              </vx-tooltip>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Yeni Kayıt Ekle"
      style="z-index: 10"
      height="auto"
      :active.sync="eklePopup"
    >
      <div class="vx-row" style="height:120px">
        <div class="vx-col w-full">
          <vs-upload
            ref="upload"
            :action="urlRequest"
            :show-upload-button="false"
            @change="handleFileChange()"
            text="Resim Ekle"
            fileName="img"
            style="height:15px !important"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px !important">
        <div class="vx-col w-full lg:w-6/12">
          <div class="w-full">
            <label style="color: red; margin-left: 5px; font-size: 13px">VUKAAT TARIHI</label>
            <DxDateBox
              style="z-index: 50"
              type="date"
              v-model="sendModel.tarih"
              :format="kriterDateFormat"
              cssClass="dateBoxClasses"
            />
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="w-full" id="myClass">
            <vs-input
              style="z-index: 50"
              label="VUKAAT SAATI"
              type="time"
              v-model="sendModel.saat"
              :format="kriterDateFormat2"
              class="w-full"
            />
          </div>
        </div>
      </div>
      <div class="vx-row" style="margin-top:10px !important">
        <div class="vx-col w-full">
          <label>Açıklama</label>
          <vs-textarea
            v-model="sendModel.aciklama"
            maxlength="198"
            label="Açıklaması"
            height="140px"
          />
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px !important">
        <div class="vx-col w-full">
          <vs-button class="w-full" color="success" @click="resimYukle()">Kaydet</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Kayıt Güncelle"
      style="z-index: 10"
      height="auto"
      :active.sync="updatePopup"
    >
      <div class="vx-row" style="height:120px">
        <div class="vx-col w-full lg:w-1/12" v-for="document in uploadRows">
          <div class="image-area">
            <img :src="document" width="100" height="100px" @click="resimAc(document)" />
            <vs-button
              id="img-button"
              class="remove-image"
              style="display: inline;"
              @click="resimSil(document)"
            >&#215;</vs-button>
          </div>
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px !important">
        <div class="vx-col w-full lg:w-3/12">
          <div class="w-full">
            <label style="color: red; margin-left: 5px; font-size: 13px">VUKAAT TARIHI</label>
            <DxDateBox
              style="z-index: 50"
              type="date"
              v-model="updateModel.tarih"
              :format="kriterDateFormat"
              cssClass="dateBoxClasses"
            />
          </div>
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <div class="w-full" id="myClass">
            <vs-input
              style="z-index: 50"
              label="VUKAAT SAATI"
              type="time"
              v-model="updateModel.saat"
              :format="kriterDateFormat2"
              class="w-full"
            />
          </div>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <div class="w-full">
            <label>Açıklama</label>
            <vs-textarea
              v-model="updateModel.aciklama"
              maxlength="198"
              label="Açıklaması"
              height="140px"
            />
          </div>
        </div>
      </div>

      <div class="vx-row" style="margin-top:10px !important">
        <div class="vx-col sm:w-1/2 w-full"></div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="success" @click="updateSend()">Güncelle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Resim" :active.sync="resimPopup">
      <div class="vx-row" style="margin-top:10px">
        <div class="vx-col w-full">
          <img :src="seciliResim" width="960" height="640" />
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
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxSelection,
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import vSelect from "vue-select";
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
import axios from "axios";
export default {
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    vSelect,
    DxGroupPanel,
    DxDateBox,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxSelection,
    DxPager,
    DxPaging,
    DxEditing,
    notify,
    moment
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      kriterDateFormat2: {
        hour: "2-digit",
        minute: "2-digit"
      },
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      defaultSaat: {
        hour: new Date().getHours(), // 0 - 23
        minute: new Date().getMinutes()
      },
      defaultDay: moment(new Date()).format("YYYY/MM/DD"),
      eklePopup: false,
      updatePopup: false,
      sendModel: {
        tarih: "",
        saat: "",
        aciklama: "",
        images: ""
      },
      updateModel: {
        tarih: "",
        saat: "",
        aciklama: "",
        images: ""
      },
      seciliSatir: "",
      imageRows: [],
      uploadRows: [],
      urlRequest: "",
      resimPopup: false,
      seciliResim: ""
    };
  },
  methods: {
    async resimGuncelle() {
      var files = [];
      this.uploadRows.forEach(s => {
        if (!s.remove) {
          files.push(s);
        }
      });
      this.$refs.upload.filesx = [];
      this.$refs.upload.srcs = [];
      this.imageRows = [];
      this.uploadRows = [];
      if (files.length == 0) {
        await this.updateSend();
        return;
      }
      this.$vs.loading();
      var user = JSON.parse(localStorage.getItem("UserData"));
      var compKey = localStorage.getItem("secilenFirmaKeyi");
      this.urlRequest = `https://document.d7ksuper.com/api/ApiDocument/ekle?id=0&uygulamaAdi=VukaatKayit&firmaAdi=${compKey}&UserId=${user.id}&&documentName=aekurt`;

      var request = new FormData();
      var index = 0;
      files.forEach(element => {
        request.append("file[" + index + "]", element);
        index++;
      });
      this.updateModel.images = "";
      await axios
        .post(this.urlRequest, request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = response.data.Data;
            for (var i = 0; i < satirlar.length; i++) {
              if (i === satirlar.length - 1) {
                //sonuncu satir
                this.updateModel.images =
                  this.updateModel.images + satirlar[i].DocumentName;
              } else {
                this.updateModel.images =
                  this.updateModel.images + satirlar[i].DocumentName + "|";
              }
            }

            await this.satirSend();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async resimSil(document) {
      console.log(this.uploadRows);
      console.log(document);

      for (var i = 0; i < this.uploadRows.length; i++) {
        var cleanedUrl = this.uploadRows[i];

        if (cleanedUrl == document) {
          this.uploadRows.splice(i, 1);
          console.log("girdim");
          break;
        }
      }
      console.log(this.uploadRows);
      return;
      var satirlar = [];
      this.masrafDetay.Documents.forEach(s => {
        if (s != document) {
          satirlar.push(s);
          //console.log(s);
        }
      });
      this.masrafDetay.Documents = [];
      this.masrafDetay.Documents = satirlar;
    },
    resimAc(document) {
      this.seciliResim = "";
      this.resimPopup = true;
      this.seciliResim = document;
    },
    async resimYukle() {
      var files = [];
      this.imageRows.forEach(s => {
        if (!s.remove) {
          files.push(s);
        }
      });
      this.$refs.upload.filesx = [];
      this.$refs.upload.srcs = [];
      this.imageRows = [];
      if (files.length == 0) {
        await this.satirSend();
        return;
      }
      this.$vs.loading();
      var user = JSON.parse(localStorage.getItem("UserData"));
      var compKey = localStorage.getItem("secilenFirmaKeyi");
      this.urlRequest = `https://document.d7ksuper.com/api/ApiDocument/ekle?id=0&uygulamaAdi=VukaatKayit&firmaAdi=${compKey}&UserId=${user.id}&&documentName=aekurt`;

      var request = new FormData();
      var index = 0;
      files.forEach(element => {
        request.append("file[" + index + "]", element);
        index++;
      });
      this.sendModel.images = "";
      await axios
        .post(this.urlRequest, request)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            var satirlar = response.data.Data;
            for (var i = 0; i < satirlar.length; i++) {
              if (i === satirlar.length - 1) {
                //sonuncu satir
                this.sendModel.images =
                  this.sendModel.images + satirlar[i].DocumentName;
              } else {
                this.sendModel.images =
                  this.sendModel.images + satirlar[i].DocumentName + "|";
              }
            }

            await this.satirSend();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async handleFileChange() {
      this.imageRows = this.$refs.upload.filesx;
      var sil = 0;
      this.imageRows.forEach(s => {
        if (
          s.name.includes(".png") ||
          s.name.includes(".jpg") ||
          s.name.includes(".jpeg")
        ) {
          sil = 1;
        }
        if (sil == 0) {
          this.$refs.upload.filesx.forEach(x => {
            if (x.name == s.name) {
              this.$refs.upload.filesx.splice(x);
              this.$refs.upload.srcs.splice(x);
            }
          });
          notify(
            "Eklediğiniz Dosya Resim Formatında Değildir ! Örn(.jpg, .png, .jpeg)",
            "error",
            2500
          );
        }
        sil = 0;
      });
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "VukaatListesiGetir"
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı"
            });

            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });

            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async satirEkle() {
      this.sendModel.tarih = moment(new Date()).format("YYYY/MM/DD");
      this.sendModel.saat = moment(this.defaultSaat).format("HH:mm");
      this.sendModel.aciklama = "";
      this.sendModel.images = "";
      this.imageRows = [];
      this.$refs.upload.filesx = [];
      this.$refs.upload.srcs = [];
      this.eklePopup = true;
    },
    async satirSend() {
      if (this.sendModel.tarih == "" || this.sendModel.tarih == null) {
        notify("Tarih Boş Olamaz..!", "error", 3000);
        return;
      }
      if (this.sendModel.saat == "" || this.sendModel.saat == null) {
        notify("Saat Boş Olamaz..!", "error", 3000);
        return;
      }
      if (this.sendModel.aciklama == "" || this.sendModel.aciklama == null) {
        notify("Açıklama Boş Olamaz..!", "error", 3000);
        return;
      }
      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: "",
        TARIH: moment(this.sendModel.tarih).format("yyyy/MM/DD"),
        SAAT: this.sendModel.saat,
        ACIKLAMA: this.sendModel.aciklama,
        IMAGES: this.sendModel.images
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "VukaatKayitOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.dataSource
              .store()
              .insert({
                EVRAKNO: response.data,
                TARIH: this.sendModel.tarih,
                SAAT: this.sendModel.saat,
                ACIKLAMA: this.sendModel.aciklama
              })
              .then(() => this.dataSource.reload());
            this.eklePopup = false;
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async satirDuzenle(data) {
      this.seciliSatir = data;
      this.updateModel.saat = data.SAAT;
      this.updateModel.tarih = moment(data.TARIH).format("YYYY/MM/DD");
      this.updateModel.aciklama = data.ACIKLAMA;
      this.updatePopup = true;
      this.uploadRows = data.IMAGES.split("|");
    },
    async updateSend() {
      if (this.updateModel.tarih == "" || this.updateModel.tarih == null) {
        notify("Tarih Boş Olamaz..!", "error", 3000);
        return;
      }
      if (
        this.updateModel.saat == "" ||
        this.updateModel.saat == null ||
        this.updateModel.saat == "Invalid date"
      ) {
        notify("Saat Boş Olamaz..!", "error", 3000);
        return;
      }
      if (
        this.updateModel.aciklama == "" ||
        this.updateModel.aciklama == null
      ) {
        notify("Açıklama Boş Olamaz..!", "error", 3000);
        return;
      }

      this.$vs.loading();
      var jsonmodel = {
        EVRAKNO: this.seciliSatir.EVRAKNO,
        TARIH: moment(this.updateModel.tarih).format("YYYY/MM/DD"),
        SAAT: this.updateModel.saat,
        ACIKLAMA: this.updateModel.aciklama,
        IMAGES: this.updateModel.images
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "VukaatKayitOlustur"
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(response0 => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
            this.dataSource.store()._array.forEach(a => {
              if (a.EVRAKNO == this.seciliSatir.EVRAKNO) {
                a.TARIH = moment(this.updateModel.tarih).format("YYYY/MM/DD");
                a.SAAT = this.updateModel.saat;
                a.ACIKLAMA = this.updateModel.aciklama;
              }
            });

            this.updatePopup = false;
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center"
            });

            return;
          }
        })
        .catch(response => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center"
          });
        });
    },
    async satirSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Vukuat Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.seciliSatir = data;
          var kriterler2 = {
            ModulName: "ZU_VUKU",
            DocNo: this.seciliSatir.EVRAKNO
          };

          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler2),
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
          var response0 = await this.$http.post(
            "Com/RunMacroWithAuth",
            request
          );
          var response = JSON.parse(response0.data.data);
          this.dataSource.store().remove(data.ID);
          this.$vs.loading.close();

          if (response.result == false) {
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response.message,
              acceptText: "Kapat",
              accept: null
            });
          }
          this.dataSource.reload();
        }
      });
    }
  }
};
</script>

<style>
#myClass .vs-input--label {
  color: red;
}
#myClass .vs-con-input {
  max-height: 38px;
}
.vuesax-app-is-ltr .con-input-upload {
  height: 80px;
  width: 80px;
}
.vx-card .vx-card__collapsible-content img {
  height: 80px;
  width: 80px;
}
.vuesax-app-is-ltr .con-img-upload .img-upload {
  height: 80px;
  width: 80px;
}

.image-area {
  position: relative;
  width: 100%;
  background-color: #333;
  padding: 0;
  margin: 0;
}
.image-area img {
  max-width: 100%;
  height: auto;
  padding: 0;
  margin: 0;
}
.remove-image {
  display: none;
  position: absolute;
  top: -5px;
  right: -10px;
  border-radius: 5em;
  padding: 0;
  margin: 0;
  text-decoration: none;
  font: 900 21px/20px sans-serif;
  background: #555;
  color: #fff;
}
#img-button {
  padding: 5px;
}
.remove-image:hover {
  background: #e54e4e;
  padding: 3px 7px 5px;
  top: -11px;
  right: -11px;
}
.remove-image:active {
  background: #e54e4e;
  top: -10px;
  right: -11px;
  padding: 0;
  margin: 0;
}
</style>