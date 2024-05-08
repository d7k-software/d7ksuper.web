<template>
  <div class>
    <div class="vx-row">
      <div class="vx-col w-full sm:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
            <div class="vx-row">
              <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="ilkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="sonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 5px !important">
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="birOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12" style="padding-left: 3px; padding-right: 3px">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="birSonrakiEvrakaGit"
                ></vs-button>
              </div>
            </div>
          </div>

          <div class="vx-col w-full sm:w-6/12" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="success"
              class="w-full"
              style="height: 83px; padding: 0"
              @click="temizle()"
            >
              <feather-icon icon="MinusCircleIcon"></feather-icon>
              <br />Temizle
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-1/12">
        <div class="vx-row" style>
          <div class="vx-col w-full" style="padding-left: 3px; padding-right: 3px">
            <vs-button
              color="danger"
              class="w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil()"
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />Sil
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-9/12">
        <div class="vx-row" style="margin: 0 !important">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input label="Evrak No" v-model="RECL04.EVRAKNO" disabled class="w-full" />
          </div>
          <div class="vx-col w-full lg:w-6/12">
            <div class="w-full">
              <vs-input v-model="RECL04.NOTES" label="Açıklama" class="w-full" autocomplete="nope" />
            </div>
          </div>
          <div class="vx-col lg:w-2/12 w-full mt-6">
            <DxDateBox
              label="Başlangıç Tarihi"
              type="date"
              v-model="RECL04.TARIH1"
              :format="kriterDateFormat"
            />
          </div>
          <div class="vx-col lg:w-2/12 w-full mt-6">
            <DxDateBox
              label="Bitiş Tarihi"
              type="date"
              v-model="RECL04.TARIH2"
              :format="kriterDateFormat"
            />
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full lg:w-6/12"></div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-button color="success" class="w-full" @click="hesapla()">Hesapla ve Dağıt</vs-button>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-button
              color="warning"
              class="w-full"
              @click="fislereDagit()"
            >Üretim Fişlerine Kaydet</vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs v-model="tabIndex">
          <vs-tab label="Masraf Payı Dağıtımı">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  :show-row-lines="true"
                  :show-borders="true"
                  :column-auto-width="true"
                  :word-wrap-enabled="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :remote-operations="false"
                  height="75vh"
                >
                  <DxPager
                    :show-page-size-selector="true"
                    :allowed-page-sizes="pageSizes"
                    :show-info="true"
                  />
                  <DxExport :enabled="true" :allow-export-selected-data="true" />
                  <DxPaging :enabled="true" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="true"
                    mode="cell"
                    :allow-deleting="false"
                    :use-icons="true"
                  />
                  <DxGroupPanel :visible="false" />
                  <DxGrouping :auto-expand-all="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />
                  <DxColumn
                    data-field="ENDEKS"
                    caption="Masraf Tipi"
                    :allow-editing="false"
                    cellTemplate="masrafTipi"
                  />
                  <template #masrafTipi="{ data }">
                    <div class="w-full">
                      <vs-select
                        :options="masrafTurleri"
                        size="small"
                        autocomplete
                        class="w-full"
                        v-model="data.data.ENDEKS"
                      >
                        <vs-select-item
                          :key="index"
                          :value="item.KOD"
                          :text="item.KOD + ' - '+item.AD"
                          v-for="(item, index) in masrafTurleri"
                        />
                      </vs-select>
                    </div>
                  </template>
                  <DxColumn
                    data-field="YONTEM"
                    caption="Dağıtım Anahtarı"
                    cellTemplate="dagitimTemp"
                    :allow-editing="false"
                  />

                  <template #dagitimTemp="{ data }">
                    <div class="w-full">
                      <vs-select
                        :options="dagitimAnahtarlari"
                        size="small"
                        autocomplete
                        class="w-full"
                        v-model="data.data.YONTEM"
                      >
                        <vs-select-item
                          :key="index"
                          :value="item.KOD"
                          :text="item.KOD + ' - '+item.AD"
                          v-for="(item, index) in dagitimAnahtarlari"
                        />
                      </vs-select>
                    </div>
                  </template>

                  <DxColumn
                    :width="140"
                    data-field="TUTAR"
                    caption="Dağıtılacak Tutar"
                    alignment="right"
                    format="#,##0.### ₺"
                    data-type="number"
                  ></DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
          <vs-tab label="Hesaplama ve Dağıtım Sonucu">
            <div class="vx-row">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource2"
                  :show-row-lines="true"
                  :show-borders="true"
                  :column-auto-width="true"
                  :word-wrap-enabled="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :remote-operations="false"
                  height="75vh"
                  @context-menu-preparing="onContextMenuPreparing"
                >
                  <DxPager
                    :show-page-size-selector="true"
                    :allowed-page-sizes="pageSizes"
                    :show-info="true"
                  />
                  <DxExport :enabled="true" :allow-export-selected-data="true" />
                  <DxPaging :enabled="true" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    mode="cell"
                    :allow-deleting="false"
                    :use-icons="true"
                  />
                  <DxGroupPanel :visible="false" />
                  <DxGrouping :auto-expand-all="false" />
                  <DxColumn data-field="ID" caption="ID" :visible="false" />

                  <DxColumn
                    data-field="URTFISEVRAKNO"
                    :width="110"
                    caption="Üretim Fiş Evrakno"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="TARIH"
                    caption="Tarih"
                    data-type="date"
                    format="dd/MM/yyyy"
                    :width="110"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="KOD"
                    :width="130"
                    caption="Stok Kodu"
                    :allow-editing="false"
                  />
                  <DxColumn data-field="AD" caption="Stok Adı" :allow-editing="false" />
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_01"
                    caption="Masraf Payı 1"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_02"
                    caption="Masraf Payı 2"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_02"
                    caption="Masraf Payı 2"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_03"
                    caption="Masraf Payı 3"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_04"
                    caption="Masraf Payı 4"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="MASRAFPAYI_05"
                    caption="Masraf Payı 5"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="S00_MASRF_DAGTM_KS1"
                    caption="Dağıtım Katsayısı 1"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="S00_MASRF_DAGTM_KS2"
                    caption="Dağıtım Katsayısı 2"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>

                  <DxColumn
                    :width="120"
                    data-field="S00_MASRF_DAGTM_KS3"
                    caption="Dağıtım Katsayısı 3"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="S00_MASRF_DAGTM_KS4"
                    caption="Dağıtım Katsayısı 4"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                  <DxColumn
                    :width="120"
                    data-field="S00_MASRF_DAGTM_KS5"
                    caption="Dağıtım Katsayısı 5"
                    alignment="right"
                    format="#,##0.###"
                    data-type="number"
                    :allow-editing="false"
                  ></DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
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
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import moment from "moment";
import contextMenu from "../ui-elements/MixingMenu";

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxDateBox,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing,
    moment
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      dataSource2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      RECL04: {
        EVRAKNO: "",
        NOTES: "",
        TARIH1: moment(new Date()).format("DD/MM/YYYY"),
        TARIH2: moment(new Date()).format("DD/MM/YYYY")
      },
      oncekievrakno: "",
      tabIndex: 0,
      dagitimAnahtarlari: [],
      masrafTurleri: []
    };
  },

  methods: {
    // makroya gönderirken nerden gittiğimi anlamak için
    // 1 - KAYDET 2- HESAPLA 3 - HESAPLA - ÜRETİM FİŞLERİNE DAĞIT
    async hesapla() {
      const uData = JSON.parse(localStorage.getItem("UserData"));
      var orders = this.dataSource.store()._array;
      const req = [];
      orders.forEach(or => {
        const reqItem = {
          YONTEM: or.YONTEM,
          ENDEKS: or.ENDEKS,
          TUTAR: or.TUTAR,
          TRNUM: or.TRNUM
        };
        req.push(reqItem);
      });
      var json = {
        EVRAKNO: this.RECL04.EVRAKNO,
        NOTES: this.RECL04.NOTES,
        TARIH1: moment(this.RECL04.TARIH1).format("DD/MM/YYYY"),
        TARIH2: moment(this.RECL04.TARIH2).format("DD/MM/YYYY"),
        SATIRLAR: req,
        STATU: 2,
        D7KUSER: uData.email
      };
      // this.$vs.loading();

      var jsonconvert = JSON.stringify(json);
      //  console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "RECL04Olustur"
      };

      try {
        this.$vs.dialog({
          color: "success",
          title: "Bildirim",
          text: "Hesaplama başladı. Bitince tarafınıza bildirim gelecek.",
          acceptText: "Tamam",
          accept: null
        });
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();

                return;
              } else {
                this.$vs.loading.close();
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                color: "success",
                title: "Başarılı",
                text: "İşlem Başarılı"
              });
              this.temizle();
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async dagitimSonucu(satirlar) {
      this.dataSource2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      satirlar.forEach(or => {
        this.dataSource2
          .store()
          .insert(or)
          .then(() => this.dataSource2.reload());
      });

      this.tabIndex = 1;
    },
    async fislereDagit() {
      const uData = JSON.parse(localStorage.getItem("UserData"));
      var orders = this.dataSource.store()._array;
      const req = [];
      orders.forEach(or => {
        const reqItem = {
          YONTEM: or.YONTEM,
          ENDEKS: or.ENDEKS,
          TUTAR: or.TUTAR,
          TRNUM: or.TRNUM
        };
        req.push(reqItem);
      });
      var json = {
        EVRAKNO: this.RECL04.EVRAKNO,
        NOTES: this.RECL04.NOTES,
        TARIH1: moment(this.RECL04.TARIH1).format("DD/MM/YYYY"),
        TARIH2: moment(this.RECL04.TARIH2).format("DD/MM/YYYY"),
        SATIRLAR: req,
        STATU: 3, //
        D7KUSER: uData.email
      };

      var jsonconvert = JSON.stringify(json);
      //  console.log(jsonconvert);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "RECL04Olustur"
      };

      try {
        this.$vs.dialog({
          color: "success",
          title: "Bildirim",
          text:
            "Hesaplama ve Dağıtım başladı. Bitince tarafınıza bildirim gelecek.",
          acceptText: "Tamam",
          accept: null
        });
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(async response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();

                return;
              } else {
                this.$vs.loading.close();
              }
            } else {
              this.$vs.loading.close();
              this.$vs.notify({
                color: "success",
                title: "Başarılı",
                text: "İşlem Başarılı"
              });
              this.temizle();
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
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
        queryKey: "OperatorBilgileriListele"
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

    closePopup() {
      //
    },

    async kaydet() {
      var json = {
        Name: "Ahmet Emin Kurt"
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "HataTest"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı"
                });
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async temizle() {
      this.ekranTemizle();
    },
    async ekranTemizle() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.dataSource2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.tabIndex = 0;
      this.RECL04.EVRAKNO = "";
      this.RECL04.NOTES = "";
      this.RECL04.TARIH1 = moment(new Date()).format("DD/MM/YYYY");
      this.RECL04.TARIH2 = moment(new Date()).format("DD/MM/YYYY");
    },

    async ilkEvrakaGit() {
      this.evrakYukle("", "ilkevrak");
    },
    async sonEvrakaGit() {
      this.evrakYukle("", "sonevrak");
    },
    async birOncekiEvrakaGit() {
      var evrakno = this.RECL04.EVRAKNO;
      if (this.RECL04.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "bironceki");
    },
    async birSonrakiEvrakaGit() {
      var evrakno = this.RECL04.EVRAKNO;
      if (this.RECL04.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.evrakYukle(evrakno, "birsonraki");
    },
    async evrakYukle(evrakno, islem) {
      this.ekranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.$vs.loading();

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "RECL04E",
          queryKey: "SonEvrakNoGetir" /* son evrak için */
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.RECL04.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "RECL04E",
          queryKey: "IlkEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.RECL04.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "RECL04E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.RECL04.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
        this.$vs.loading.close();
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "RECL04E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir"
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.RECL04.EVRAKNO = ("          " + deger[0].EVRAKNO.trim()).substr(
            -10
          );
        }
      } else if (islem == "") {
        this.RECL04.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.RECL04.EVRAKNO == "") {
        this.RECL04.EVRAKNO = evrakno;
      }

      if (this.RECL04.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.RECL04.EVRAKNO,
          queryKey: "RECL04EEvrakGetir" /* RECL04 DEĞİŞECEK */
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.RECL04.NOTES = evrak[0].NOTES;
              this.RECL04.TARIH1 = evrak[0].TARIH1;
              this.RECL04.TARIH2 = evrak[0].TARIH2;

              var kriterler1 = {
                metin1: this.RECL04.EVRAKNO,
                queryKey: "RECL04TSatirlariGetir"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then(resX => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach(or => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                    this.$vs.loading.close();
                  });
                  this.dagitimSatirlari();
                })
                .catch(er => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: "Hata",
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center"
                  });
                });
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
      }
      this.$vs.loading.close();
    },
    async dagitimSatirlari() {
      this.dataSource2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      var kriterler1 = {
        metin1: this.RECL04.EVRAKNO,
        queryKey: "RECL04TDagitimSatirlariGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then(resX => {
          var degerT = JSON.parse(resX.data.data.dataJson);

          degerT.forEach(or => {
            this.dataSource2
              .store()
              .insert(or)
              .then(() => this.dataSource2.reload());
            this.$vs.loading.close();
          });
        })
        .catch(er => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: er.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async EvrakSil() {
      if (this.RECL04 != null) {
        if (this.RECL04.EVRAKNO == "" || this.RECL04.EVRAKNO == null) {
          notify("Lütfen Evrak Seçiniz.!", "error", 2000);
          return;
        }
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "RECL04",
            DocNo: this.RECL04.EVRAKNO
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil"
          };
          this.$vs.loading();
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
                this.$vs.loading.close();
                this.ekranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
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
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center"
              });
            });
        }
      });
    },
    async dagitimAnahtarlariGetir() {
      this.kriterler1 = {
        queryKey: "RECL04TDagitimAnahtarlari"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.dagitimAnahtarlari = satirlar;
        });
    },
    async masrafTurleriGetir() {
      this.kriterler1 = {
        queryKey: "RECL04TMasrafTurleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.masrafTurleri = satirlar;
        });
    }
  },
  created() {
    this.dagitimAnahtarlariGetir();
    this.masrafTurleriGetir();
  }
};
</script>
