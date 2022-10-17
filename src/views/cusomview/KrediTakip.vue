<template>
  <div>
    <div class="vx-row">
      <div
        class="vx-col w-full lg:w-2/12"
        style="padding-left: 3px; padding-right: 3px; float: right !important"
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full"
          style="height: 100%; float: right !important"
          @click="detayEkle"
        >
          Firma Tanımla
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-1/12"></div>
      <div class="vx-col w-full lg:w-1/12" style="float: right !important">
        <div class="vx-col w-full">
          <h5>Kredi Durumu</h5>
        </div>
        <vs-switch v-model="krediStatus" style="width: 80%; margin-top: 3%">
          <span slot="on">Açık</span>
          <span slot="off">Kapalı</span>
        </vs-switch>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="Listele"
        >
          Listele
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="danger"
          class="w-full"
          style="float: right !important"
          @click="krediler"
        >
          Tümünü Getir
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="onSaving"
        >
          KAYDET
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          @click="krediEkle"
          style="float: right"
          color="warning"
          class="w-full"
          >Kredi Ekle</vs-button
        >
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxDataGrid
              key-expr="ID"
              :data-source="dataSource"
              :root-value="-1"
              :show-row-lines="true"
              :show-borders="true"
              :column-auto-width="true"
              @row-updated="editRecord"
              @row-removed="removeRecord"
            >
              <DxExport :enabled="true" :allow-export-selected-data="true" />
              <DxPaging :enabled="false" />
              <DxHeaderFilter :visible="true" />
              <DxFilterRow :visible="true" />
              <DxFilterPanel :visible="true" />
              <DxEditing
                :allow-updating="true"
                :allow-adding="false"
                mode="cell"
                :allow-deleting="true"
                :use-icons="true"
              />
              <DxGroupPanel :visible="true" />
              <DxGrouping :auto-expand-all="false" />
              <DxColumn
                :group-index="0"
                data-field="reftexT01"
                caption="Kredi Adı"
                :allow-editing="false"
              />
              <DxColumn
                data-field="bankaad"
                caption="Banka Bilgisi"
                width="200px"
                :allow-editing="false"
              />
              <DxColumn
                data-field="firma"
                caption="Firma Bilgisi"
                alignment="center"
                :allow-editing="false"
              />
              <DxColumn
                data-field="reftexT03"
                caption="Kredi Türü"
                alignment="center"
              />

              <DxColumn
                data-field="vade"
                caption="Vade"
                alignment="right"
                type="number"
                :allow-editing="false"
              />
              <DxColumn
                data-field="tarih"
                caption="Son Ödeme Tarihi"
                alignment="center"
                :allow-editing="true"
              />
              <DxColumn
                data-field="taksitsay"
                caption="Taksit"
                alignment="right"
                :allow-editing="true"
                sort-order="asc"
              />

              <DxColumn
                data-field="taksittutar"
                caption="Taksit Tutarı"
                value-format="#,##0"
                :allow-editing="true"
                :visible="true"
              />

              <DxSummary>
                <DxGroupItem
                  column="taksittutar"
                  summary-type="sum"
                  alignment="right"
                  :show-in-group-footer="true"
                  value-format="#,##0"
                  display-format="Toplam Kredi: {0}"
                />
                <DxGroupItem
                  column="faiz"
                  summary-type="sum"
                  alignment="right"
                  :show-in-group-footer="true"
                  value-format="#,##0"
                  display-format="Toplam Faiz: {0}"
                />
              </DxSummary>

              <DxColumn
                data-field="faiz"
                caption="Faiz Tutarı"
                alignment="right"
                value-format="#,##0"
                type="number"
                :allow-editing="true"
              />

              <DxColumn
                data-field="anapara"
                caption="Anapara"
                alignment="right"
                value-format="#,##0"
                type="number"
                :allow-editing="true"
                :visible="false"
              />
              <DxColumn
                data-field="parabirimi"
                caption="Para Birimi"
                alignment="center"
                :allow-editing="false"
              />
              <DxColumn
                data-field="aciklama"
                caption="Açıklama"
                alignment="center"
              />
              <DxColumn
                data-field="reftexT02"
                caption="Ödendiği Tarih"
                alignment="center"
              />
              <DxColumn
                :width="65"
                cellTemplate="krediTemp"
                caption="İşlemler"
              ></DxColumn>
              <template #krediTemp="{ data }">
                <div class="flex flex-wrap">
                  <vx-tooltip text="Ödendi" v-if="data.data.refnuM05 === 1">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="success"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-dollar-sign"
                      @click="editPayVerifyClick(data)"
                    ></vs-button>
                  </vx-tooltip>
                  <vx-tooltip text="Ödenmedi" v-else>
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="dark"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-dollar-sign"
                      @click="editPayVerifyClick(data)"
                    ></vs-button>
                  </vx-tooltip>
                </div>
              </template>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </div>
    <vs-popup
      class="holamundo"
      title="Kredi Tanımla"
      :active.sync="popupKrediEkle"
      style="z-index: 9 !important"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-2/3 w-full">
          <vs-input
            label="Kredi Adı"
            class="w-full"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.reftexT01"
          />
        </div>
        <div class="vx-col sm:w-1/3 w-full">
          <label>ilk Taksit Son Ödeme Tarihi</label>
          <datepicker
            v-model="krediRequest.tarih"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            class="selectExample w-full"
            label="Banka Arama"
            autocomplete
            v-model="selectedBanka"
            @input="kodAdSourceCikis"
          >
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.BANKAAD"
              v-for="(item, index) in bankalar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            class="selectExample w-full"
            label="Kredi Türü"
            autocomplete
            v-model="krediRequest.reftexT03"
          >
            <vs-select-item
              :key="index"
              :value="item.KREDITURU"
              :text="item.KREDITURU"
              v-for="(item, index) in kredituru"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            class="selectExample w-full"
            label="Firma Seç"
            autocomplete
            v-model="krediRequest.firma"
          >
            <vs-select-item
              :key="index"
              :value="item.reftexT02"
              :text="item.reftexT02"
              v-for="(item, index) in firmalar"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-select
            class="selectExample w-full"
            label="Para Birimi Seç"
            autocomplete
            v-model="krediRequest.parabirimi"
          >
            <vs-select-item
              :key="index"
              :value="item.PARABIRIMI"
              :text="item.PARABIRIMI"
              v-for="(item, index) in parabirimleri"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            label="Vade"
            class="w-full"
            type="number"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.vade"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            label="Taksit Tutarı"
            class="w-full"
            type="number"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.taksittutar"
          />
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            label="Toplam Faiz Tutarı"
            class="w-full"
            type="number"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.refnuM01"
          />
        </div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-input
            label="Anapara"
            class="w-full"
            type="number"
            style="width: 100% !important; padding-bottom: 5px"
            v-model="krediRequest.anapara"
          />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-textarea
            label="Açıklama"
            class="vs-textarea"
            style="width: %100; color: black"
            v-model="krediRequest.aciklama"
          ></vs-textarea>
        </div>
      </div>

      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            @click="satiraEkle"
            style="float: right; width: 200px; margin-top: 20px"
            color="success"
            >Krediyi Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="İşlem Tipi Ekle"
      :active.sync="showStatusPopup"
    >
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input
              class="w-full"
              placeholder="İşlem Tipi"
              v-model="requestTip.reftexT02"
            />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveStatus()"
              >Kaydet</vs-button
            >
          </div>
        </div>
        <vs-table
          ref="table"
          width="100%"
          height="80%"
          single
          v-model="selected"
          max-items="6"
          pagination
          :data="Statutes"
        >
          <template slot="thead">
            <vs-th sort-key="id">Kod</vs-th>
            <vs-th sort-key="name">Ad</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">
                    {{ tr.id }}
                  </p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.reftexT02 }}</p>
                </vs-td>
                <vs-td>
                  <vx-tooltip text="Durum Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="removeTip(tr.id)"
                    ></vs-button>
                  </vx-tooltip>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
      </div>
    </vs-popup>
  </div>
</template>
 <script>
import { DxTreeList } from "devextreme-vue/tree-list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import moment from "moment";
import notify from "devextreme/ui/notify";
import {
  DxDataGrid,
  DxColumn,
  DxGrouping,
  DxGroupPanel,
  DxSearchPanel,
  DxPaging,
  DxEditing,
  DxSummary,
  DxGroupItem,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxExport,
  DxTotalItem,
} from "devextreme-vue/data-grid";
export default {
  components: {
    DxTreeList,
    DxColumn,
    DataSource,
    ArrayStore,
    DxGrouping,
    DxGroupPanel,
    DxSearchPanel,
    DxDataGrid,
    DxPaging,
    DxEditing,
    DxSummary,
    DxGroupItem,
    Datepicker,
    moment,
    notify,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxExport,
    DxTotalItem,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupKrediEkle: false,
      krediStatus: true,
      format: "dd/MM/yyyy",
      caption: [],
      bankalar: [],
      firmalar: [],
      kredituru: [],
      languages: lang,
      parabirimleri: [],
      selectedBanka: [],
      odeme: "",
      krediRequest: {
        bankaad: "",
        bankakod: "",
        firma: "",
        parabirimi: "",
        reftexT01: "",
        aciklama: "",
        tarih: "",
        vade: 0,
        taksittutar: 0,
        taksitsay: 0,
        faiz: 0,
        anapara: 0,
        refnuM01: 0,
        reftexT05: "",
        refnuM05: 0, //ödendi kontrolü
        reftexT02: "",
        reftexT03: "",
      },
      showStatusPopup: false,
      role: "FIRMAKREDITANIMI",
      requestTip: {
        reftexT01: "FIRMAKREDITANIMI",
        reftexT02: "",
      },
      Statutes: [],
      statuName: "",
      selected: "",
    };
  },

  methods: {
    async editPayVerifyClick(data) {
      this.odeme = data.data.refnuM05;
      if (this.odeme == 0) {
        data.data.refnuM05 = 1;
        this.odeme = "";
        data.data.reftexT02 = moment(new Date()).format("DD/MM/YYYY");
        var e = data;
        this.editRecord(e);
        return;
      } else if (this.odeme == 1) {
        data.data.refnuM05 = 0;
        this.odeme = "";
        data.data.reftexT02 = "";
        var e = data;
        this.editRecord(e);
        return;
      }
      // console.log(data.data.refnuM05);
    },
    async editRecord(e) {
      if (e.data.reftexT05 == "") {
        return;
      }
      let newRecordRequest = {
        id: e.data.id,
        bankaad: e.data.bankaad,
        bankakod: e.data.bankakod,
        firma: e.data.firma,
        parabirimi: e.data.parabirimi,
        reftexT01: e.data.reftexT01,
        aciklama: e.data.aciklama,
        tarih: e.data.tarih,
        vade: e.data.vade,
        taksittutar: e.data.taksittutar,
        taksitsay: e.data.taksitsay,
        faiz: e.data.faiz,
        anapara: e.data.anapara,
        refnuM01: e.data.refnuM01,
        refnuM05: e.data.refnuM05, //para ödeme güncellemesi
        reftexT02: e.data.reftexT02, //ödendi Tarihi
        reftexT03: e.data.reftexT03, //Kredi Türü
        reftexT05: "dolu",
      };

      this.$http
        .put("KrediTakip/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async satiraEkle() {
      if (
        this.krediRequest.reftexT01 == null ||
        this.krediRequest.reftexT01 == ""
      ) {
        notify("Krediye isim Tanımlayınız", "error", 1000);
        return;
      }
      if (this.krediRequest.tarih == null || this.krediRequest.tarih == "") {
        notify("İlk Taksit için Son Ödeme Tarihi Giriniz", "error", 1000);
        return;
      }
      if (
        this.krediRequest.bankakod == null ||
        this.krediRequest.bankakod == ""
      ) {
        notify("Lütfen Banka Seçimi Yapınız", "error", 1000);
        return;
      }
      if (this.krediRequest.firma == null || this.krediRequest.firma == "") {
        notify("Lütfen Firma Seçimi Yapınız", "error", 1000);
        return;
      }
      if (
        this.krediRequest.parabirimi == null ||
        this.krediRequest.parabirimi == ""
      ) {
        notify("Lütfen Parabirimi Seçimi Yapınız", "error", 1000);
        return;
      }
      if (
        this.krediRequest.taksittutar == null ||
        this.krediRequest.taksittutar == ""
      ) {
        notify("Lütfen Taksit Tutarı Giriniz Yapınız", "error", 1000);
        return;
      }
      if (
        this.krediRequest.refnuM01 == null ||
        this.krediRequest.refnuM01 == ""
      ) {
        notify("Lütfen Toplam Faiz Tutarını Giriniz Yapınız", "error", 1000);
        return;
      }

      var tarih = new Date(this.krediRequest.tarih).getTime();
      //console.log(tarih);

      for (let i = 0; i < this.krediRequest.vade; i++) {
        this.krediRequest.taksitsay = i + 1;
        this.krediRequest.faiz =
          this.krediRequest.refnuM01 / this.krediRequest.vade;

        var tariharttir = tarih + i * 30 * 24 * 60 * 60 * 1000;
        this.krediRequest.tarih = moment(tariharttir).format("DD/MM/YYYY");
        this.dataSource.store().insert(this.krediRequest);
      }

      this.dataSource.reload();
      this.krediRequest.bankaad = null;
      this.krediRequest.bankakod = null;
      this.krediRequest.firma = null;
      this.krediRequest.parabirimi = null;
      this.krediRequest.reftexT01 = "";
      this.krediRequest.aciklama = "";
      this.krediRequest.tarih = "";
      this.krediRequest.vade = 0;
      this.krediRequest.taksittutar = 0;
      this.krediRequest.taksitsay = 0;
      this.krediRequest.faiz = 0;
      this.krediRequest.anapara = 0;
      this.krediRequest.refnuM01 = 0;
      this.krediRequest.refnuM05 = 0;
      this.krediRequest.reftexT02 = "";

      this.popupKrediEkle = false;
    },
    async onSaving() {
      this.$vs.loading();

      var orders = this.dataSource
        .store()
        ._array.filter((f) => f.reftexT05 == "");
      const req = [];
      orders.forEach((or) => {
        const reqItem = {
          bankaad: or.bankaad,
          bankakod: or.bankakod,
          firma: or.firma,
          parabirimi: or.parabirimi,
          reftexT01: or.reftexT01,
          aciklama: or.aciklama,
          tarih: or.tarih,
          vade: or.vade,
          taksittutar: or.taksittutar,
          taksitsay: or.taksitsay,
          faiz: or.faiz,
          anapara: or.anapara,
          refnuM01: or.refnuM01,
          refnuM05: or.refnuM05,
          reftexT02: or.reftexT02,
          reftexT03: or.reftexT03,
          reftexT05: "dolu",
        };
        req.push(reqItem);
      });

      this.$http
        .post("KrediTakip/CreateList", req)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center",
          });
          // console.log(response);

          this.$vs.loading.close();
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
    async removeRecord(e) {
      if (e.data.reftexT05 == "") {
        return;
      }
      this.$http
        .delete("KrediTakip/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Silme Başarılı.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async kodAdSourceCikis() {
      this.krediRequest.bankaad = this.selectedBanka.BANKAAD;
      this.krediRequest.bankakod = this.selectedBanka.BANKAKOD;
      //console.log(this.krediRequest);
    },
    async krediEkle() {
      this.popupKrediEkle = true;
    },
    async initBankalar() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipBankaGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.bankalar = JSON.parse(response.data.data.dataJson);
      //console.log(this.bankalar);
      this.$vs.loading.close();
    },
    async initParabirimi() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipParaBirimleriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.parabirimleri = JSON.parse(response.data.data.dataJson);
      //console.log(this.firmalar);
      this.$vs.loading.close();
    },

    async initKrediTuru() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KrediTakipKrediTuruGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kredituru = JSON.parse(response.data.data.dataJson);
      //console.log(this.firmalar);
      this.$vs.loading.close();
    },

    async krediler() {
      //var response = await this.$http.get("KrediTakip/GetAll");

      try {
        var response = await this.$http.get("KrediTakip/GetAll");
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
          //console.log(response.data);
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async Listele() {
      this.kredilerStatusGet();
    },
    async kredilerStatusGet() {
      if (this.krediStatus == true) {
        var status = "acik";
      } else if (this.krediStatus == false) {
        var status = "kapali";
      }

      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get(
          "KrediTakip/GetAllStatu?statu=" + status
        );
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    detayEkle() {
      this.showStatusPopup = true;
    },
    async islemTipi() {
      try {
        var response = await this.$http.get(
          "GenelAmacli/GetByRef01?ref01=" + this.role
        );
        if (response.status == 200) {
          this.Statutes = response.data;
          this.firmalar = this.Statutes;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (e) {
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }

      //  this.$vs.loading();
      // this.kriterler1 = {
      //   queryKey: "KrediTakipFirmaGetir",
      // };
      // var response = await this.$http.post(
      //   "v1/Dynamic/GetQueryReplaceData",
      //   this.kriterler1
      // );
      // this.firmalar = JSON.parse(response.data.data.dataJson);
      // //console.log(this.firmalar);
      // this.$vs.loading.close();
    },

    async saveStatus() {
      this.$vs.loading();
      this.showStatusPopup = false;
      this.$http
        .post("GenelAmacli/Create", this.requestTip)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi kaydı başarılı.",
            color: "success",
            position: "top-center",
          });
          this.islemTipi();
          this.$vs.loading.close();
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
      this.requestTip.reftexT02 = "";
    },
    async removeTip(e) {
      this.showStatusPopup = false;
      this.$http
        .delete("GenelAmacli/Delete?id=" + e)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "İşlem Tipi silindi.",
            color: "success",
            position: "top-center",
          });
          this.islemTipi();
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
          this.islemTipi();
        });
    },
  },

  created() {
    this.initBankalar();
    this.initParabirimi();
    this.initKrediTuru();
    this.kredilerStatusGet();
    this.islemTipi();
  },
};
</script>
<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;
  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  margin-top: 10px;
}
</style>
