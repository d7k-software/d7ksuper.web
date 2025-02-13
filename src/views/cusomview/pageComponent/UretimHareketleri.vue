<template>
  <div>
    <div class="vx-row mt-4">
      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-6/12">
            <label>Başlangıç Tarihi</label>
            <DxDateBox
              type="datetime"
              v-model="request.tarih1"
              :format="kriterDateFormat"
            />
          </div>
          <div class="vx-col w-full sm:w-6/12">
            <label>Bitiş Tarihi</label>
            <DxDateBox
              type="datetime"
              v-model="request.tarih2"
              :format="kriterDateFormat"
            />
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-1/12 mt-3">
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-radio color="success" v-model="Aralik" vs-value="tumu"
              >Tümünü Getir</vs-radio
            >
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full mt-1">
            <vs-radio color="dark" v-model="Aralik" vs-value="arasi"
              >Aralık Getir</vs-radio
            >
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-3/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-5/12 mt-4">
            <vs-switch
              v-model="Type"
              class="w-full mt-4"
              v-if="Aralik == 'arasi'"
            >
              <h6 slot="on" style="color: white">X Adete Kadar</h6>
              <h6 slot="off">X Adet Sonraki</h6>
            </vs-switch>
          </div>
          <div class="vx-col w-full sm:w-7/12">
            <vs-input
              v-if="Type == true && Aralik == 'arasi'"
              class="w-full"
              label="X Adete Kadar Üretimi Getir"
              v-model="request.aziniGetir"
              type="number"
            />
            <vs-input
              v-if="Type == false && Aralik == 'arasi'"
              class="w-full"
              label="X Adetten Sonraki Üretimi Getir"
              v-model="request.fazlasiniGetir"
              type="number"
            />
          </div>
        </div>
      </div>

      <div class="vx-col w-full sm:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-4/12">
            <vs-input
              class="w-full"
              label="İş Emri No"
              v-model="request.isEmriNo"
            />
          </div>
          <div class="vx-col w-full sm:w-4/12">
            <vs-button
              color="danger"
              class="w-full mt-6"
              @click="isEmriDuzenle()"
              >İş Emrini Düzenle</vs-button
            >
          </div>
          <div class="vx-col w-full sm:w-4/12">
            <vs-button
              color="success"
              class="w-full mt-6"
              @click="tezgahKodListele()"
              >Listele</vs-button
            >
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-3">
      <div class="vx-col w-full">
        <DxDataGrid
          id="gridContainer"
          :data-source="dataSource"
          :show-borders="true"
          :show-row-lines="true"
          :remote-operations="false"
          :column-min-width="50"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="false"
          @selection-changed="onSelectionChanged"
          height="60vh"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            mode="cell"
            :allow-deleting="false"
          />
          <DxGroupPanel :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
          <DxPaging :enabled="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumn :width="80" data-field="ID" caption="ID" :visible="true" />

          <DxColumnFixing :enabled="true" />

          <DxColumn
            data-field="TEZGAH"
            caption="Tezgah"
            :allow-editing="false"
          />
          <DxColumn
            data-field="IS_EMRI_NO"
            caption="İş Emri"
            :allow-editing="false"
          />
          <DxColumn
            data-field="VARDIYA"
            caption="Vardiya"
            :allow-editing="false"
          />

          <DxColumn
            :width="120"
            data-field="STATU"
            caption="Durum"
            :allow-editing="false"
          />
          <DxColumn
            data-field="DURSEBEPKOD"
            caption="Dur Kod"
            :allow-editing="false"
          />
          <DxColumn
            data-field="DURSEBEPAD"
            caption="Dur Ad"
            :allow-editing="false"
          />
          <DxColumn
            :width="180"
            data-field="ZAMAN"
            caption="Zaman"
            :allow-editing="false"
          ></DxColumn>
          <DxColumn
            :width="180"
            data-field="SURE"
            caption="Süre (sn)"
            :allow-editing="false"
            data-type="number"
          >
          </DxColumn>
          <DxColumn
            :width="180"
            data-field="ADET"
            caption="Adet"
            :allow-editing="false"
            data-type="number"
          ></DxColumn>
          <DxColumn
            :width="180"
            data-field="TOPLAMADET"
            caption="Toplam Adet"
            :allow-editing="false"
            data-type="number"
          ></DxColumn>
        </DxDataGrid>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="İş Emir Değiştir"
      height="auto"
      :active.sync="duzenlePopup"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full"></div>
        <div class="vx-col sm:w-1/3 w-full"></div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="detaySource"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="140"
            :row-alternation-enabled="true"
            :allow-column-reordering="false"
            :allow-column-resizing="false"
            height="60vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
            />

            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumn
              :width="40"
              data-field="ID"
              caption="ID"
              :visible="false"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              :width="150"
              data-field="JOBNO"
              caption="İş Emri"
              :allow-editing="false"
            />
            <DxColumn
              :width="90"
              data-field="ANA_URUN_KODU"
              caption="Ürün Kod"
              :allow-editing="false"
            />
            <DxColumn
              :width="300"
              data-field="ANA_URUN_ACIK"
              caption="Ürün Ad"
              :allow-editing="false"
            />

            <DxColumn
              data-field="IS_EMRI_MIKTARI"
              caption="İş Emri Miktarı"
              :allow-editing="false"
              data-type="number"
            >
            </DxColumn>

            <DxColumn
              caption="İşlem"
              :width="120"
              alignment="right"
              :fixed="true"
              fixedPosition="right"
              cell-template="settingTemplate"
            />
            <template #settingTemplate="{ data }">
              <div class="vx-row">
                <div class="vx-col w-full">
                  <vs-button
                    class="w-full"
                    color="danger"
                    size="small"
                    @click="isEmriniDegis(data.data)"
                    >İş Emrine Bağla</vs-button
                  >
                </div>
              </div>
            </template>
          </DxDataGrid>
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
  DxColumnChooser,
  DxPager,
  DxPaging,
  DxEditing,
  DxSelection,
} from "devextreme-vue/data-grid";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import "flatpickr/dist/flatpickr.css";
import "vue2-datepicker/index.css";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";
import DxDateBox from "devextreme-vue/date-box";
import * as lang from "vuejs-datepicker/src/locale";
import moment from "moment";
import { watch } from "vue";
export default {
  components: {
    moment,
    DxDateBox,
    DxSelection,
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
    DxEditing,
    ArrayStore,
    DataSource,
  },
  props: {
    tezgahObject: {
      type: Object,
    },
  },
  data() {
    return {
      pageSizes: [20, 50, 200, 500],
      // dataSource: new DataSource({
      //   store: new ArrayStore({
      //     data: null,
      //     key: "ID",
      //   }),
      // }),
      dataSource: null,
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      selectedRows: [],
      uretimEmirleri: [],
      duzenlePopup: false,
      seciliJobno: "",
      languages: lang,
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      request: {
        tarih1: new Date(new Date().setMinutes(new Date().getMinutes() - 15)),
        tarih2: new Date(),
        aziniGetir: 0,
        fazlasiniGetir: 0,
        tezgahKod: "",
        isEmriNo: "",
        sendMiktar: "",
      },
      Type: true,
      Aralik: "tumu",
    };
  },
  created() {},
  watch: {
    tezgahObject() {
      if (this.tezgahObject != null) {
        if (this.tezgahObject.TezgahKod != undefined) {
          this.uretimEmirleriGetir();
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: null,
              key: "ID",
            }),
          });
          this.selectedRows = [];
        }
      }
    },
  },
  methods: {
    async isEmriniDegis(data) {
      this.seciliJobno = data.JOBNO;
      var satirlar = this.selectedRows;
      let kriterID = "";
      if (satirlar.length == 1) {
        kriterID = satirlar[0].ID; // Tek satırsa, doğrudan ID atanıyor
      } else {
        for (var i = 0; i < satirlar.length; i++) {
          if (i === 0) {
            kriterID = satirlar[i].ID; // İlk ID doğrudan ekleniyor
          } else {
            kriterID += "," + satirlar[i].ID; // Sonraki ID'ler virgülle ekleniyor
          }
        }
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İş Emri Ata`,
        text:
          "Seçtiğiniz hareketlerin iş emri bilgisini değiştirmek istiyormusunuz ? " +
          "Kullanılacak İş Emri Bilgisi: " +
          this.seciliJobno,
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: kriterID.toString(),
            metin2: this.seciliJobno,
            queryKey: "TezgahinHareketlerineIsemriGir",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              if (response.status == 200) {
                var satirlar = this.dataSource.store()._array;
                this.selectedRows.forEach((selectedRow) => {
                  let row = satirlar.find(
                    (satir) => satir.ID === selectedRow.ID
                  );
                  if (row) {
                    row.IS_EMRI_NO = this.seciliJobno;
                  }
                });

                this.$vs.loading.close();
                this.duzenlePopup = false;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: "Kayıt Sırasında Bir Hata Oluştu..",
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            })
            .catch((error) => {
              console.log(error);
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
              this.$vs.loading.close();
            });
        },
      });
    },
    async isEmriDuzenle() {
      if (this.selectedRows.length == 0) {
        notify("Lütfen Hareket Satırı Seçimi Yapınız...!", "error", 3000);
        return;
      }
      this.duzenlePopup = true;
      this.seciliJobno = "";
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.selectedRows = selectedRowsData;
    },
    async tezgahKodListele() {
      this.selectedRows = [];
      this.dataSource = null;
      // this.dataSource = new DataSource({
      //   store: new ArrayStore({
      //     data: null,
      //     key: "ID",
      //   }),
      // });
      if (this.tezgahObject == null || this.tezgahObject == "") {
        notify("Tezgah Kodu Boş Olamaz..!", "error", 3000);
        return;
      }

      if (this.Aralik == "tumu") {
        this.request.sendMiktar = "";
      } else {
        if (this.Type == true) {
          this.request.sendMiktar =
            "AND TOPLAMADET <" + this.request.aziniGetir;
        } else {
          this.request.sendMiktar =
            "AND TOPLAMADET >=" + this.request.fazlasiniGetir;
        }
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: moment(this.request.tarih1).format("YYYY-MM-DD HH:mm:ss"),
        metin2: moment(this.request.tarih2).format("YYYY-MM-DD HH:mm:ss"),
        metin3: this.tezgahObject.TezgahKod,
        metin4: this.request.isEmriNo,
        metin5: this.request.sendMiktar,
        queryKey: "TezgahinUretimHareketleriniGetir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length == 0) {
              notify(
                "Tezgahta aradığınız kriterlere ait herhangi bir hareket kaydı bulunamadı..!",
                "warning",
                5000
              );
            } else {
              // this.dataSource = satirlar;
              this.dataSource = new DataSource({
                store: new ArrayStore({
                  data: satirlar,
                  key: "ID",
                }),
              });
              // satirlar.forEach((or) => {
              //   this.dataSource
              //     .store()
              //     .insert(or)
              //     .then(() => this.dataSource.reload());
              // });
            }
          }
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.$vs.loading.close();
        });
    },
    async uretimEmirleriGetir() {
      this.kriterler1 = {
        metin1: this.tezgahObject.TezgahKod,
        queryKey: "LogoHareketTezgahIsemirleri",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var satirlar = JSON.parse(response.data.data.dataJson);
      satirlar.forEach((or) => {
        this.detaySource
          .store()
          .insert(or)
          .then(() => this.detaySource.reload());
      });
    },
  },
};
</script>
