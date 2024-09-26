<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <vs-tabs v-model="tabIndex" vs-alignment="fixed" alignment="fixed">
          <!-- Listeleme Tarafı -->
          <vs-tab label="Liste" vs-label="List">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-2/12">
                <vs-button
                  color="success"
                  class="w-full"
                  style=" float: right !important;margin-top:15px"
                  @click="getJobs()"
                >İş Emirleri Listele</vs-button>
              </div>
              <div class="vx-col w-full lg:w-10/12"></div>
            </div>
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="dataSource"
                  height="650px"
                  :word-wrap-enabled="true"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                >
                  <DxPager :allowed-page-sizes="pageSizes" :show-page-size-selector="true" />
                  <DxPaging :page-size="50" />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport :enabled="true" :allow-export-selected-data="true" />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />
                  <DxSelection mode="single" :allowSelectAll="true" :width="40" />
                  <DxColumn data-field="JOBNO" caption="İş Emri No" :allow-editing="false" />
                  <DxColumn data-field="VARDIYA" caption="Vardiya Bilgisi" :allow-editing="false" />
                  <DxColumn
                    :width="140"
                    data-field="TEZGAH"
                    caption="Tezgah"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="140"
                    data-field="OPERASYON"
                    caption="Operasyon"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="BASLANGICTARIH"
                    caption="Başlangıç Tarihi"
                    data-type="datetime"
                    format="dd/MM/yyyy HH:MM"
                    :width="180"
                    :allow-editing="false"
                  />

                  <DxColumn
                    :width="120"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="cariKartTemplate"
                  ></DxColumn>

                  <template #cariKartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col sm:w-1/2 w-full">
                        <vs-button
                          style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                          @click="detayGetir(data)"
                        >
                          <vx-tooltip text="Düzenle" style="text-align: center; margin: auto">
                            <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-send" />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
          <vs-tab label="Düzenle" vs-label="Edit">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-2/12">
                <vs-input
                  style="width: 100%"
                  label="Vardiya Başlangıç"
                  disabled
                  v-model="zamanDilimiBaslangic"
                />
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <vs-input
                  style="width: 100%"
                  disabled
                  label="Vardiya Bitiş"
                  v-model="zamanDilimiBitis"
                />
              </div>
              <div class="vx-col w-full lg:w-2/12 mt-6">
                <!-- <vs-button
                  color="warning"
                  icon="icon-user"
                  icon-pack="feather"
                  class="w-full"
                  @click="tezgahSureAktar()"
                >Tezgah Aktar</vs-button>-->
              </div>
              <div class="vx-col w-full lg:w-2/12 mt-6">
                <vs-button
                  color="warning"
                  icon="icon-user"
                  icon-pack="feather"
                  class="w-full"
                  @click="calisanlar()"
                >Çalışanları Gör</vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12 mt-6">
                <vs-button
                  color="black"
                  icon="icon-send"
                  icon-pack="feather"
                  class="w-full"
                  @click="logoyaAktar()"
                  :disabled="aktarimyetkiBilgisi == 'yok'"
                >Logoya Aktar</vs-button>
              </div>
              <div class="vx-col w-full lg:w-2/12" style="margin-top:7px">
                <vs-button
                  color="success"
                  class="w-full"
                  style=" float: right !important;margin-top:15px"
                  @click="degistir()"
                  :disabled="selectedRows.length<2"
                >Değiştir</vs-button>
              </div>
            </div>
            <div class="vx-row" style="margin-top: 10px">
              <div class="vx-col w-full">
                <DxDataGrid
                  :data-source="detaySource"
                  height="650px"
                  :word-wrap-enabled="false"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                  @selection-changed="onSelectionChanged"
                  @row-updated="sureDegisti"
                  key-expr="ID"
                >
                  <DxRowDragging
                    :allow-reordering="true"
                    :on-reorder="onReorder"
                    :show-drag-icons="showDragIcons"
                  />
                  <DxPaging :enabled="false" />

                  <DxPager
                    :show-page-size-selector="true"
                    :allowed-page-sizes="pageSizes"
                    :show-info="true"
                  />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport :enabled="true" :allow-export-selected-data="true" />
                  <DxEditing
                    :allow-updating="true"
                    :allow-adding="false"
                    :allow-deleting="false"
                    mode="cell"
                  />

                  <!-- <DxSelection mode="multiple" :allowSelectAll="true" :width="40" /> -->
                  <DxSorting mode="none" />
                  <DxScrolling mode="virtual" />
                  <!-- :group-index="0" -->
                  <DxColumn
                    :width="60"
                    data-field="BASID"
                    caption="Vardiya Aralığı"
                    :allow-editing="false"
                    :group-index="0"
                    group-cell-template="groupCellTemplate"
                  />
                  <template #groupCellTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col">{{ data.value }}. Vardiya</div>
                      <div class="vx-col w-full lg:w-1/12">
                        <vs-button
                          color="success"
                          icon="icon-plus"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px;"
                          @click="popupAc(data)"
                        >Satır Ekle</vs-button>
                      </div>
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-button
                          color="warning"
                          icon="icon-refresh-cw"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px;"
                          @click="groupSureHesapla(data.value)"
                        >Yeniden Hesapla</vs-button>
                      </div>
                      <div class="vx-col w-full lg:w-2/12">
                        <vs-button
                          color="blue"
                          icon="icon-clock"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px;"
                          @click="baslangicZamaniDegis(data.data)"
                        >Başlangıç Zamanını Değiştir</vs-button>
                      </div>
                      <div class="vx-col w-full lg:w-1/12">
                        <vs-button
                          color="danger"
                          icon="icon-save"
                          icon-pack="feather"
                          class="w-full"
                          style="float: right !important; padding: 3px;"
                          @click="groupKaydet(data.data)"
                        >Kaydet</vs-button>
                      </div>

                      <div class="vx-col w-full lg:w-2/12"></div>
                    </div>
                  </template>
                  <DxColumn :width="60" data-field="ID" caption="ID" :allow-editing="false" />
                  <DxColumn
                    :width="160"
                    data-field="JOBNO"
                    caption="İş Emri"
                    :allow-editing="false"
                    :visible="true"
                  />
                  <DxColumn :width="80" data-field="STATU" caption="Durum" :allow-editing="false" />
                  <DxColumn data-field="DURSEBEPAD" caption="Duruş" :allow-editing="false" />
                  <DxColumn
                    :width="120"
                    data-field="URETIM_MIKTARI"
                    caption="Üretim Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="120"
                    data-field="ISKARTA_MIKTARI"
                    caption="Iskarta Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="120"
                    data-field="FIRE_MIKTARI"
                    caption="Fire Mik."
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    :visible="true"
                  />
                  <DxColumn
                    :width="80"
                    data-field="VARDIYA"
                    caption="Vardiya"
                    :allow-editing="false"
                  />
                  <DxColumn
                    :width="90"
                    data-field="VARDIYA_STATU"
                    caption="Vardiya Durumu"
                    :allow-editing="false"
                  />

                  <DxColumn
                    :width="150"
                    data-field="BTARIH"
                    caption="Baş Tarihi"
                    :allow-editing="false"
                    data-type="datetime"
                  />

                  <DxColumn
                    :width="150"
                    data-field="BITTARIH"
                    caption="Bit Tarihi"
                    :allow-editing="true"
                    data-type="datetime"
                  />
                  <DxColumn
                    data-field="FARK"
                    caption="Süre (dk)"
                    :allow-editing="false"
                    data-type="number"
                    :visible="true"
                  />
                  <DxColumn
                    :width="130"
                    :fixed="true"
                    caption="İşlemler"
                    fixedPosition="right"
                    cellTemplate="cariKartTemplate"
                  ></DxColumn>

                  <template #cariKartTemplate="{ data }">
                    <div class="vx-row">
                      <div class="vx-col sm:w-1/2 w-full">
                        <vs-button
                          style="
                  padding: 0.15rem 2rem !important;
                  padding-left: 0px !important;
                  background-color: #6c7b8b !important;
                  width: 40px;
                "
                          @click="()=> {deletePopup=true;deletedRow=data.data;}"
                        >
                          <vx-tooltip text="Detay" style="text-align: center; margin: auto">
                            <vs-avatar style="height: 100%" icon-pack="feather" icon="icon-trash" />
                          </vx-tooltip>
                        </vs-button>
                      </div>
                    </div>
                  </template>
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="yeniSatirPopup">
      <div class="vx-row">
        <div class="vx-col sm:w-4/12 w-full">
          <span>Süre (Dakika)</span>
          <vs-input class="w-full" type="number" v-model="yeniSatir.fark" />
        </div>
        <div class="vx-col sm:w-4/12 w-full">
          <span>Durum</span>
          <vs-select
            autocomplete
            class="selectExample"
            v-model="yeniSatir.statu"
            width="100%"
            @change="durumDegis()"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in durumlar"
            />
          </vs-select>
        </div>
        <div class="vx-col sm:w-4/12 w-full" v-if="yeniSatir.statu=='D'">
          <span>Duruş Sebebi</span>
          <vs-select autocomplete class="selectExample" v-model="durus" width="100%">
            <vs-select-item
              :key="index"
              :value="item"
              :text="item.DURSEBEPAD + ' - ' + item.DURSEBEPKOD"
              v-for="(item, index) in duruslar"
            />
          </vs-select>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            class="w-full"
            style=" float: right !important;margin-top:15px"
            @click="satirEkle()"
          >Satır Ekle</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="deletePopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operasyon Bildirimini Silmek İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="satirSil()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="Uyarı" height="auto" :active.sync="aktarPopup">
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Operasyon Bildirimlerini Aktarmak İstediğinize Emin misiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="aktarSend()">Evet</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">Hayır</vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="tarihPopup"
      style="z-index:99 !important"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Lütfen Vardiya Başlangıç Saatiini Seçiniz ?</b>
        </p>
      </div>
      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col w-full">
          <DxDateBox
            placeholder="Sevk Tarihi"
            :value="new Date()"
            type="datetime"
            v-model="baslangicZamani.TARIH"
            :format="kriterDateFormat"
          />
        </div>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button color="success" type="border" class="w-full" @click="baslangicDegis()">Tamam</vs-button>
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button class="w-full" color="danger" type="border" @click="closePopup()">İptal</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="İş Emrinde Çalışan Personeller"
      height="auto"
      :active.sync="personelGorPopup"
      style="z-index: 90 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="personelDataSource"
            height="65vh"
            :word-wrap-enabled="true"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
          >
            <DxPaging :enabled="true" />

            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumnFixing :enabled="false" />
            <DxColumnChooser :enabled="false" />
            <DxGroupPanel :visible="false" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="false" />
            <DxGrouping :auto-expand-all="false" />
            <DxExport :enabled="false" :allow-export-selected-data="false" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              :allow-editing="false"
              mode="cell"
            />
            <DxColumn data-field="JOBNO" caption="İş Emrinde" :allow-editing="false" />

            <DxColumn
              data-field="PERSONELSAYISI"
              caption="Personel Sayısı"
              :allow-editing="false"
              data-type="number"
              :visible="true"
            />
            <DxColumn
              data-field="BASLANGICTARIH"
              caption="Başlangıç Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:MM"
              sort-order="asc"
              :width="180"
              :allow-editing="false"
            />
            <DxColumn
              data-field="BITISTARIH"
              caption="Bitiş Tarihi"
              data-type="datetime"
              format="dd/MM/yyyy HH:MM"
              :width="180"
              :allow-editing="false"
            />
            <DxColumn
              data-field="SURE"
              caption="Süre (dk)"
              :allow-editing="false"
              data-type="number"
              :visible="true"
            />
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
  DxSorting,
  DxRowDragging
} from "devextreme-vue/data-grid";
import moment from "moment";
import * as lang from "vuejs-datepicker/src/locale";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import DxDateBox from "devextreme-vue/date-box";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";

export default {
  props: ["url", "comp"],
  components: {
    vSelect,
    DxDateBox,
    DxRowDragging,
    DataSource,
    ArrayStore,
    moment,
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
    DxSorting
  },
  data() {
    return {
      now: null,
      kriterDateFormat: {
        year: "4-digit",
        month: "narrow",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      },
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 }
      },
      languages: lang,

      pageSizes: [50, 100, 200, 500],
      languages: lang,
      detaySource: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      tabIndex: 0,
      jobnoDatas: [],
      selectedJobNo: "",
      selectedRow: "",
      selectedRows: [],
      duruslar: [],
      durus: [],
      deletedRow: [],
      durumlar: [
        { AD: "Üretim", KOD: "U" },
        { AD: "Durus", KOD: "D" },
        { AD: "Hazırlık", KOD: "A" }
      ],

      seciliGroup: "",
      showDragIcons: true,
      yeniSatirPopup: false,
      deletePopup: false,
      aktarPopup: false,
      tarihPopup: false,
      baslangicZamani: {
        ID: 0,
        BASID: 0,
        TARIH: ""
      },
      aktarimItems: [],
      yeniSatir: { duruskod: "", durusad: "", fark: 0, statu: "" },
      zamanDilimiBaslangic: "",
      zamanDilimiBitis: "",
      operasyonKodu: "",
      companyId: 0,
      //
      personeller: [],
      personelSendList: [],
      toplamUretimSuresi: 0,
      personelDataSource: new DataSource({
        store: new ArrayStore({
          data: null
        })
      }),
      personelGorPopup: false,
      aktarimyetkiBilgisi: "yok"
    };
  },
  created() {
    this.getJobs();
    this.duruslariGetir();
    this.logoAktarimYetkisi();
    var companies = JSON.parse(localStorage.getItem("UserData")).companies;
    var compKey = localStorage.getItem("secilenFirmaKeyi");
    this.companyId = companies.filter(s => s.companyKey == compKey)[0].id;
  },
  methods: {
    async isEmriAktarildiSil() {
      this.dataSource.store().remove(this.selectedRow.ID);
      this.dataSource.reload();
      this.tabIndex = 0;
    },
    async tezgahSureAktar() {
      var veriler = this.detaySource;
      let ilkTarih = veriler[0].BTARIH;
      let sonTarih = veriler[0].BITTARIH;
      var toplamDk = 0;
      var toplamMik = 0;

      for (let i = 0; i < veriler.length; i++) {
        if (veriler[i].STATU == "U") {
          toplamMik = veriler[i].URETIM_MIKTARI + toplamMik;
        }
        if (new Date(veriler[i].BTARIH) < new Date(ilkTarih)) {
          ilkTarih = veriler[i].BTARIH;
        }
        if (new Date(veriler[i].BITTARIH) > new Date(sonTarih)) {
          sonTarih = veriler[i].BITTARIH;
        }
        if (veriler[i].STATU != "D") {
          toplamDk = Number(veriler[i].FARK) + toplamDk;
        }
      }

      var request = {
        queryKey: "OperasyonTezgahSureAktar",
        args: [
          {
            key: "@PRODORDREF",
            value: this.selectedRow.PRODORDREF.toString()
          },
          {
            key: "@DISPLINEREF",
            value: this.selectedRow.DISPLINEREF.toString()
          },
          {
            key: "@EMPREF",
            value: this.selectedRow.EMPREF.toString()
          },
          {
            key: "@BASLANGICTARIH",
            value: ilkTarih
          },
          {
            key: "@BITISTARIH", // Burada yanlışlıkla yine @BASLANGICTARIH yazılmış
            value: sonTarih
          },
          {
            key: "@SURE",
            value: toplamDk.toString()
          },
          {
            key: "@OPAMOUNT",
            value: toplamMik.toString()
          }
        ]
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", request)
        .then(response => {
          if (response.status == 200) {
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
    async logoAktarimYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "LogoAktarimButonYetkisi") {
              if (or.value.includes(userData.email)) {
                this.aktarimyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.aktarimyetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    },
    async calisanlariAktar() {
      var sureler = this.detaySource;
      var toplamMik = 0;

      sureler.forEach(s => {
        if (s.STATU == "U") {
          toplamMik = s.URETIM_MIKTARI + toplamMik;
        }
      });

      var UretimMikDk = toplamMik / this.toplamUretimSuresi;

      if (this.personelSendList.length > 0) {
        var satirlar = this.personelSendList;

        for (var i = 0; i < satirlar.length; i++) {
          var satir = satirlar[i];
          console.log(satir);
          var request = {
            queryKey: "OperasyonCalisanSureAktar",
            args: [
              {
                key: "@PRODORDREF",
                value: satir.PRODORDREF.toString()
              },
              {
                key: "@DISPLINEREF",
                value: satir.DISPLINEREF.toString()
              },
              {
                key: "@EMPREF",
                value: satir.EMPREF.toString()
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(
                  satir.BASLANGICTARIH,
                  "DD/MM/YYYY - HH:mm:ss"
                ).format("YYYY-MM-DD HH:mm:ss")
              },
              {
                key: "@BITISTARIH", // Burada yanlışlıkla yine @BASLANGICTARIH yazılmış
                value: moment(satir.BITISTARIH, "DD/MM/YYYY - HH:mm:ss").format(
                  "YYYY-MM-DD HH:mm:ss"
                )
              },
              {
                key: "@SURE",
                value: satir.SURE.toString()
              },
              {
                key: "@OPAMOUNT",
                value: Math.round(UretimMikDk * satir.OPAMOUNT).toString()
              }
            ]
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(response => {
              this.$vs.loading.close();
              if (response.status == 200) {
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
        }
      }
      // @PRODORDREF
      // @DISPLINEREF
      // @EMPREF
      // @BASLANGICTARIH
      // @BITISTARIH
      // @SURE
      // @OPAMOUNT
    },
    //
    async calisanlar() {
      var satirlar = this.personeller;
      this.personelDataSource = new DataSource({
        store: new ArrayStore({
          data: null
        })
      });

      satirlar.forEach(or => {
        this.personelDataSource
          .store()
          .insert(or)
          .then(() => this.personelDataSource.reload());
      });
      this.personelGorPopup = true;
    },
    async calisanlariGetir(data) {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: data.JOBNO,
        queryKey: "OperasyonCalisanlarKriterliGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.personeller = satirlar;
            if (this.personeller.length > 0) {
              var persSayisi = 0;
              for (var i = 0; i < this.personeller.length; i++) {
                persSayisi =
                  Number(this.personeller[i].PERSONELSAYISI) +
                  Number(persSayisi);
              }
              this.kriterler1 = {
                metin1: persSayisi.toString(), // bu kısımda personel sayısı kadar TOP sorgusu atıyor.. ve personel logical reflerini getiriyor.
                queryKey: "OperasyonCalisanSayisiGetir"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then(async response => {
                  this.$vs.loading.close();
                  if (response.status == 200) {
                    var satirlar = JSON.parse(response.data.data.dataJson);
                    this.personelSendList = [];
                    this.toplamUretimSuresi = 0;
                    this.personeller.forEach(item => {
                      for (let i = 0; i < item.PERSONELSAYISI; i++) {
                        const newItem = {
                          ...item,
                          EMPREF: satirlar[i].LOGICALREF,
                          OPAMOUNT: Number(item.SURE)
                        };
                        this.personelSendList.push(newItem);
                        this.toplamUretimSuresi =
                          Number(item.SURE) + this.toplamUretimSuresi;
                      }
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
    //
    async logoyaAktar() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Aktarım`,
        text: "Logoya Aktarım Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Aktar",
        cancelText: "Vazgeç",
        accept: async () => {
          var veriler = this.detaySource;

          let ilkTarih = veriler[0].BTARIH;
          let sonTarih = veriler[0].BITTARIH;
          var toplamDk = 0;

          for (let i = 0; i < veriler.length; i++) {
            if (new Date(veriler[i].BTARIH) < new Date(ilkTarih)) {
              ilkTarih = veriler[i].BTARIH;
            }
            if (new Date(veriler[i].BITTARIH) > new Date(sonTarih)) {
              sonTarih = veriler[i].BITTARIH;
            }
            if (veriler[i].STATU != "D") {
              toplamDk = Number(veriler[i].FARK) + toplamDk;
            }
          }
          this.$vs.loading();
          const ilkTarihformatted = ilkTarih.slice(0, 10).replace(/-/g, "");
          const sonTarihformatted = sonTarih.slice(0, 10).replace(/-/g, "");

          this.kriterler1 = {
            metin1: ilkTarih,
            metin2: sonTarih,
            metin3: ilkTarih,
            metin4: sonTarih,
            metin5: veriler[0].JOBNO,
            metin6: toplamDk.toString(),
            queryKey: "LogoIsEmriBaslangıcBitisTarihGuncelle"
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async response => {
              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Süreler aktarıldı...",
                  color: "success",
                  position: "top-center"
                });
                await this.duruslariGir();
                await this.tezgahSureAktar();
                if (this.personelSendList.length > 0) {
                  await this.calisanlariAktar();
                }
                await this.isEmriBitir();
                await this.isEmriAktarildiSil();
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
        }
      });
    },
    // User bilgisi vs Period kısmı aktarımı için firma bilgisi ve company code dinamik değil

    async duruslariGir() {
      var veriler = this.detaySource.filter(s => s.STATU == "D");
      var orderRef = await this.jobnoLogicalGetir(this.detaySource[0].JOBNO);

      if (veriler != null) {
        for (var i = 0; i < veriler.length; i++) {
          var stopRef = await this.stopCodeGetir(veriler[i].DURSEBEPKOD);

          var sendModel = {
            WOrderRef: orderRef,
            StopRef: stopRef,
            StopBegin: moment(veriler[i].BTARIH).format("YYYY-MM-DDTHH:mm:ss"),
            stopEnd: moment(veriler[i].BITTARIH).format("YYYY-MM-DDTHH:mm:ss"),
            CompanyId: this.companyId,
            Messages: null,
            IsSuccess: false,
            User: "LOGO",
            Pass: "Uct2022!*$",
            CompanyCode: "778",
            Period: "01",
            ComApiUrl: ""
          };

          await this.$http
            .post("bridge/operationaddstoptransaction", sendModel)
            .then(async response => {
              this.$vs.loading.close();
              if (response.data.isSuccess == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Duruşlar aktarıldı...",
                  color: "success",
                  position: "top-center"
                });
              } else {
                this.$vs.notify({
                  title: "Hata",
                  text: response.data.messages,
                  color: "red",
                  position: "top-center"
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
      }
      this.$vs.loading.close();
    },
    // en son is emri bitir yapmam gerekiyr yoksa devam ediyor statusunde kalıyor.
    async isEmriBitir() {
      this.kriterler1 = {
        metin1: this.detaySource[0].JOBNO.trim(),
        metin2: this.selectedRow.UE_NO.trim(),
        queryKey: "LogoIsEmriTamamlandı"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
    },
    async stopCodeGetir(stopCode) {
      this.kriterler1 = {
        metin1: stopCode,
        queryKey: "LogoDurusLogicalGetir"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      var satir = cevap[0].LOGICALREF;
      return satir;
    },
    async jobnoLogicalGetir(evrakno) {
      this.kriterler1 = {
        metin1: evrakno.trim(),
        queryKey: "JobnoLogicalGetir"
      };

      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var cevap = JSON.parse(response.data.data.dataJson);
      var satir = cevap[0].LOGICALREF;
      return satir;
    },

    async getJobs() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });
      this.detaySource = [];
      this.kriterler1 = {
        queryKey: "OperasyonKayıtJobNoGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.zamanDilimiBaslangic = "";
            this.zamanDilimiBitis = "";

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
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
    },

    //Tab geçişi Burada Yapılıyor
    async detayGetir(data) {
      this.personeller = [];
      this.selectedRow = data.data;
      this.selectedJobNo = this.selectedRow.JOBNO;

      this.kriterler1 = {
        metin1: this.selectedJobNo,
        queryKey: "OperasyonKayıtHareketleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.operasyonKodu = satirlar[0].OPERASYON;
            var dakika = 60;
            var sure_farki = 0;
            var groupid = 0;
            var firstTime = 0;
            var groupType = 0;
            this.uretimKatsayi = 0;
            const req = [];
            for (var i = 0; i < satirlar.length; i++) {
              //Son satır için Bitiş süresi var mı yok mu Kontrolu
              if (
                satirlar[i].BITISTARIH == "" ||
                satirlar[i].BITISTARIH == null ||
                satirlar[i].BITISTARIH == undefined
              ) {
                notify("Bitmemiş iş emri düzenlenemez..!", "error", 3000);
                return;
              }

              if (satirlar[i].BASID != 0) {
                groupid = satirlar[i].BASID;
              } else {
                satirlar[i].BASID = groupid;
              }
              //bu kısımda Vardiya değişiminde başlangıç zamanızı sıfırlıyorum
              if (satirlar[i].BASID > 0) {
                groupType = 0;
              }
              if (satirlar[i].ISKARTA_MIKTARI == null) {
                satirlar[i].ISKARTA_MIKTARI = 0;
              }
              if (satirlar[i].FIRE_MIKTARI == null) {
                satirlar[i].FIRE_MIKTARI = 0;
              }
              // Başlangıç ve bitiş aralığını Hesaplıyorum.
              if (satirlar[i].BASLANGICTARIH != "") {
                if (satirlar[i].BITISTARIH != "") {
                  sure_farki =
                    new Date(satirlar[i].BITISTARIH) -
                    new Date(satirlar[i].BASLANGICTARIH);
                  satirlar[i].FARK = sure_farki / 1000 / dakika;
                  satirlar[i].FARK = satirlar[i].FARK.toFixed(2);
                }
              }
              // Başlangıç ve bitiş tarihlerine yazıyorum..
              if (groupType == 0) {
                firstTime = new Date(
                  new Date(satirlar[i].BASLANGICTARIH).getTime() + sure_farki
                );
                satirlar[i].BTARIH = satirlar[i].BASLANGICTARIH;
                if (satirlar[i].BITISTARIH != "") {
                  satirlar[i].BITTARIH = moment(new Date(firstTime)).format(
                    "YYYY-MM-DD HH:mm:ss"
                  );
                } else {
                  or.BITTARIH = "";
                }
              } else {
                if (satirlar[i].BASID != 0) {
                  firstTime = new Date(
                    new Date(satirlar[i].BASLANGICTARIH).getTime() + sure_farki
                  );
                }
                // 2. satır için ilk satırda dolan zaman üzerine eklenecek
                satirlar[i].BTARIH = moment(new Date(firstTime)).format(
                  "YYYY-MM-DD HH:mm:ss"
                );
                if (satirlar[i].BITISTARIH != "") {
                  firstTime = new Date(firstTime).getTime() + sure_farki;
                  satirlar[i].BITTARIH = moment(new Date(firstTime)).format(
                    "YYYY-MM-DD HH:mm:ss"
                  );
                } else {
                  satirlar[i].BITTARIH = "";
                }
              }
              groupType = groupType + 1;
              satirlar[i].KONTROL = "";
              //
              req.push(satirlar[i]);
            }
            this.detaySource = req;

            if (
              this.selectedRow.VARDIYA == "" ||
              this.selectedRow.VARDIYA == null
            ) {
              this.$vs.notify({
                title: "Hata",
                text: "Vardiya Bilgisi Boş Olamaz !",
                color: "red",
                position: "top-center"
              });
            }

            await this.getVardiyaSure(this.selectedRow.VARDIYA);
            await this.calisanlariGetir(this.selectedRow);

            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılıdır.",
              color: "success",
              position: "top-center"
            });
            this.tabIndex = 1;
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
    async getVardiyaSure(kriter) {
      this.kriterler1 = {
        queryKey: "VardiyaSaatBilgisiGetir",
        metin1: kriter
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          var cevap = JSON.parse(response.data.data.dataJson);

          this.zamanDilimiBaslangic = cevap[0].Column1;
          this.zamanDilimiBitis = cevap[0].Column2;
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
    onSelectionChanged(e) {
      if (this.selectedRows.length > 1) {
        e.component.deselectRows(e.selectedRowsData[0].ID);
      }
      e.selectedRowsData.forEach(s => {
        if (e.selectedRowsData[0].BASID != s.BASID) {
          e.component.deselectRows(s.ID);
          notify("Vardiyalar Eşleşmedi", "error", 2000);
          return;
        }
      });
      this.selectedRows = e.selectedRowsData;
    },
    async onReorder(e) {
      if (e.toIndex == 1 && e.itemData.BASLANGICTARIH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Sonradan Eklenen Durum Başlangıç Olamaz !",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      const visibleRows = e.component.getVisibleRows();
      const toIndex = this.detaySource.findIndex(
        item => item.ID === visibleRows[e.toIndex].data.ID
      );
      const fromIndex = this.detaySource.findIndex(
        item => item.ID === e.itemData.ID
      );
      const newTasks = [...this.detaySource];
      newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, e.itemData);
      this.detaySource = newTasks;
      this.groupSureHesapla(e.itemData.BASID);
    },
    async popupAc(data) {
      this.yeniSatirPopup = true;
      this.seciliGroup = data.data;
      this.yeniSatir.durusad = "";
      this.yeniSatir.duruskod = "";
      this.yeniSatir.fark = 0;
      this.yeniSatir.statu = "";
    },
    async satirEkle() {
      var bosKontrol = this.seciliGroup.items.filter(q => q.BITISTARIH == "");
      // Vardiya kontrolü
      if (bosKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Henüz Aktif İş Emri Tamamlanmamış !",
          color: "red",
          position: "top-center"
        });
        return;
      }
      if (this.yeniSatir.statu == "D") {
        if (this.durus == "") {
          this.$vs.notify({
            title: "Hata",
            text: "Duruş Sebebi Boş Olamaz !",
            color: "red",
            position: "top-center"
          });
          return;
        }
        this.yeniSatir.durusad = this.durus.DURSEBEPAD;
        this.yeniSatir.duruskod = this.durus.DURSEBEPKOD;
      }
      if (this.yeniSatir.statu == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Durum Sebebi Boş Olamaz !",
          color: "red",
          position: "top-center"
        });
        return;
      }
      if (this.yeniSatir.fark == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Süre Boş Olamaz !",
          color: "red",
          position: "top-center"
        });
        return;
      }
      var d = new Date().getTime();
      var newGuid = "xxxxxxxx".replace(/[xy]/g, function(c) {
        var r = (d + Math.random() * 16) % 16 | 0;
        d = Math.floor(d / 16);
        return c === "x" ? r : (r & 0x3) | 0x8;
      });

      const reqItem = {
        BASID: this.seciliGroup.key,
        ID: newGuid,
        DURSEBEPAD: this.yeniSatir.durusad,
        DURSEBEPKOD: this.yeniSatir.duruskod,
        EVRAKNO: this.seciliGroup.items[0].EVRAKNO,
        FARK: this.yeniSatir.fark,
        FIRE_MIKTARI: 0,
        ISKARTA_MIKTARI: 0,
        JOBNO: this.seciliGroup.items[0].JOBNO,
        OPERATOR: this.seciliGroup.items[0].OPERATOR,
        STATU: this.yeniSatir.statu,
        SURE: 0,
        VARDIYA: this.seciliGroup.items[0].VARDIYA,
        VARDIYA_STATU: this.seciliGroup.items[0].VARDIYA_STATU,
        URETIM_MIKTARI: 0,
        BASLANGICTARIH: "",
        BITISTARIH: "",
        KONTROL: "NEW",
        OPERASYON: this.operasyonKodu,
        TEZGAH: this.seciliGroup.items[0].TEZGAH
      };
      this.detaySource.push(reqItem);
      this.groupSureHesapla(this.seciliGroup.key);
      this.yeniSatirPopup = false;
    },
    async sureDegisti(e) {
      var satir = e.data;
      var sure_farki = 0;
      var firstTime = 0;
      sure_farki = new Date(satir.BITTARIH) - new Date(satir.BTARIH);

      // Süreyi küçük girmeye çalışırsa
      if (sure_farki < 0) {
        sure_farki = Math.floor(60000 * Number(satir.FARK).toFixed(2));
        firstTime = new Date(
          new Date(satir.BASLANGICTARIH).getTime() + sure_farki
        );
        satir.BITTARIH = firstTime;

        this.$vs.notify({
          title: "Hata",
          text: "Bitiş Süresi Başlangıç Süresinden Önce Olamaz !",
          color: "danger",
          position: "top-center"
        });
        return;
      }
      satir.FARK = sure_farki / 1000 / 60;
      satir.FARK = satir.FARK.toFixed(2);
      e.data = satir;
      this.groupSureHesapla(satir.BASID);
    },
    async groupKaydet(items) {
      var satirlar = items.items;
      satirlar.forEach(s => {
        if (s.KONTROL == "NEW") {
          var request = {
            queryKey: "OperasyonSureTakipYeniSatir",
            args: [
              {
                key: "@EVRAKNO",
                value: s.EVRAKNO
              },
              {
                key: "@JOBNO",
                value: s.JOBNO
              },
              {
                key: "@URETIM_MIKTARI",
                value: s.URETIM_MIKTARI.toString()
              },
              {
                key: "@ISKARTA_MIKTARI",
                value: s.ISKARTA_MIKTARI.toString()
              },
              {
                key: "@FIRE_MIKTARI",
                value: s.FIRE_MIKTARI.toString()
              },
              {
                key: "@VARDIYA_STATU",
                value: s.VARDIYA_STATU
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@STATU",
                value: s.STATU
              },
              {
                key: "@VARDIYA",
                value: s.VARDIYA
              },
              {
                key: "@OPERATOR",
                value: s.OPERATOR
              },
              {
                key: "@DURSEBEPAD",
                value: s.DURSEBEPAD
              },
              {
                key: "@DURSEBEPKOD",
                value: s.DURSEBEPKOD
              },
              {
                key: "@SURE",
                value: s.FARK.toString()
              },
              {
                key: "@TEZGAH",
                value: s.TEZGAH
              },
              {
                key: "@OPERASYON",
                value: s.OPERASYON
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async response => {
              this.$vs.loading.close();

              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                var cevap = JSON.parse(response.data.data.dataJson);
                s.ID = cevap[0].ID;
                s.BASLANGICTARIH = moment(s.BTARIH).format(
                  "YYYY/MM/DD HH:mm:ss"
                );
                s.BITISTARIH = moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss");
                s.KONTROL = "";
              }
            })
            .catch(error => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
            });
        } else {
          var request = {
            queryKey: "OperasyonSureTakipSatirGuncelle",
            args: [
              {
                key: "@ID",
                value: s.ID.toString()
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@SURE",
                value: s.FARK.toString()
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async response => {
              this.$vs.loading.close();

              if (response.status == 200) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center"
                });
                var cevap = JSON.parse(response.data.data.dataJson);
              }
            })
            .catch(error => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
            });
        }
      });
    },

    async satirSil() {
      if (this.deletedRow.URETIM_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Üretim Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center"
        });
        this.deletePopup = false;
        return;
      }
      if (this.deletedRow.FIRE_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Fire Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center"
        });
        this.deletePopup = false;
        return;
      }
      if (this.deletedRow.ISKARTA_MIKTARI > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Iskarta Miktarı Mevcut Silme Yapılamaz !",
          color: "red",
          position: "top-center"
        });
        this.deletePopup = false;
        return;
      }
      const newTasks = [...this.detaySource];
      const req = [];
      newTasks.forEach(or => {
        if (or.ID != this.deletedRow.ID) {
          req.push(or);
        }
      });
      this.detaySource = req;
      this.deletePopup = false;
      await this.groupSureHesapla(this.deletedRow.BASID);
      await this.silKaydet(this.deletedRow);
      await this.tablodanSil(this.deletedRow);
    },
    //Silmeden önce kaydet alanı
    async silKaydet(deletedRow) {
      var silinecekSatir = deletedRow;
      const req = [];
      this.detaySource.forEach(s => {
        if (s.BASID == silinecekSatir.BASID) {
          if (s.ID != silinecekSatir.ID) {
            req.push(s);
          }
        }
      });
      req.forEach(s => {
        if (s.KONTROL == "NEW") {
          var request = {
            queryKey: "OperasyonSureTakipYeniSatir",
            args: [
              {
                key: "@EVRAKNO",
                value: s.EVRAKNO
              },
              {
                key: "@JOBNO",
                value: s.JOBNO
              },
              {
                key: "@URETIM_MIKTARI",
                value: s.URETIM_MIKTARI.toString()
              },
              {
                key: "@ISKARTA_MIKTARI",
                value: s.ISKARTA_MIKTARI.toString()
              },
              {
                key: "@FIRE_MIKTARI",
                value: s.FIRE_MIKTARI.toString()
              },
              {
                key: "@VARDIYA_STATU",
                value: s.VARDIYA_STATU
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@STATU",
                value: s.STATU
              },
              {
                key: "@VARDIYA",
                value: s.VARDIYA
              },
              {
                key: "@OPERATOR",
                value: s.OPERATOR
              },
              {
                key: "@DURSEBEPAD",
                value: s.DURSEBEPAD
              },
              {
                key: "@DURSEBEPKOD",
                value: s.DURSEBEPKOD
              },
              {
                key: "@SURE",
                value: s.FARK.toString()
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async response => {
              this.$vs.loading.close();

              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
                s.ID = cevap[0].ID;
                s.KONTROL = "";
              }
            })
            .catch(error => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
            });
        } else {
          var request = {
            queryKey: "OperasyonSureTakipSatirGuncelle",
            args: [
              {
                key: "@ID",
                value: s.ID.toString()
              },
              {
                key: "@BASLANGICTARIH",
                value: moment(s.BTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@BITISTARIH",
                value: moment(s.BITTARIH).format("YYYY/MM/DD HH:mm:ss")
              },
              {
                key: "@SURE",
                value: s.FARK.toString()
              }
            ]
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", request)
            .then(async response => {
              this.$vs.loading.close();

              if (response.status == 200) {
                var cevap = JSON.parse(response.data.data.dataJson);
              }
            })
            .catch(error => {
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center"
              });
              this.$vs.loading.close();
            });
        }
      });
    },
    async tablodanSil(deletedRow) {
      if (deletedRow.KONTROL == "") {
        this.kriterler1 = {
          metin1: deletedRow.ID.toString(),
          queryKey: "OperasyonSureTakipSatirSil"
        };
        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async response => {
            this.$vs.loading.close();
            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılıdır.",
                color: "success",
                position: "top-center"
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
    },
    // Bu alan yeniden hesaplama alanı
    async groupSureHesapla(groupId) {
      var firstTime = 0;
      var sure_farki = 0;
      var groupType = 0;
      const newTasks = [...this.detaySource];
      newTasks.forEach(or => {
        if (or.BASID == groupId) {
          sure_farki = Math.floor(60000 * Number(or.FARK).toFixed(2));
          // Başlangıç ve bitiş tarihlerine yazıyorum..
          if (groupType == 0) {
            firstTime = new Date(
              new Date(or.BASLANGICTARIH).getTime() + sure_farki
            );
            or.BTARIH = or.BASLANGICTARIH;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          } else {
            or.BTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            firstTime = new Date(firstTime).getTime() + sure_farki;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          }
          //görmek için
          groupType = groupType + 1;
        }
      });
      this.detaySource = newTasks;
    },
    async durumDegis() {
      if (this.yeniSatir.statu != "D") {
        this.yeniSatir.durusad = "";
        this.yeniSatir.duruskod = "";
        this.durus = [];
      }
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "LogoOperasyonBildirimDuruslarLogodan"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.duruslar = JSON.parse(response.data.data.dataJson);
    },
    //Vardyia Aktarım kullanılmıyor doğrudan aktarıma çevrildi...
    async vardiyaAktar(data) {
      this.aktarimItems = data.items;
      var aktarKontrol = this.aktarimItems.filter(q => q.KONTROL == "NEW");
      if (aktarKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Önce Kaydetmeniz Gerekiyor. Yeni Satır Mevcut.",
          color: "red",
          position: "top-center"
        });
        this.aktarPopup = false;
        return;
      }
      const tarihAl = this.aktarimItems[0].BTARIH.slice(0, 10);
      var sonSatir = this.aktarimItems.length - 1;
      var baslangicSureFark =
        new Date(this.aktarimItems[0].BTARIH) -
        new Date(tarihAl + " " + this.zamanDilimiBaslangic);

      var bitisSureFark =
        new Date(tarihAl + " " + this.zamanDilimiBitis) -
        new Date(this.aktarimItems[sonSatir].BITTARIH);

      if (baslangicSureFark < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Başlangıç Süresi Vardiya Başlangıcından Önce Olamaz !",
          color: "red",
          position: "top-center"
        });
        return;
      }
      if (bitisSureFark < 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Bitiş Süresi Vardiya Bitişinden Sonra Olamaz !",
          color: "red",
          position: "top-center"
        });
        return;
      }

      var sureKontrol = this.aktarimItems.filter(q => q.BITISTARIH == "");
      if (sureKontrol.length > 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Vardiya Sonlandırılmamış Aktarım Yapılamaz !",
          color: "red",
          position: "top-center"
        });
        this.aktarPopup = false;
        return;
      }
      this.aktarPopup = true;
    },
    async aktarSend() {
      this.aktarimItems.forEach(s => {
        var request = {
          queryKey: "OperasyonSureTakipAktarim",
          args: [
            {
              key: "@OperasyonId",
              value: s.ID.toString()
            },
            {
              key: "@OperasyonStatu",
              value: "1"
            }
          ]
        };
        this.$http
          .post("v1/Dynamic/GetAllWithParams", request)
          .then(async response => {
            this.$vs.loading.close();

            if (response.status == 200) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı.",
                color: "success",
                position: "top-center"
              });
              var cevap = JSON.parse(response.data.data.dataJson);
              const req = [];
              const newTasks = [...this.detaySource];
              newTasks.forEach(q => {
                if (q.ID != s.ID) {
                  req.push(q);
                }
              });
              this.detaySource = req;
            }
          })
          .catch(error => {
            this.$vs.notify({
              title: "Hata",
              text: error.response.data,
              color: "danger",
              position: "top-center"
            });
            this.$vs.loading.close();
          });
      });
      this.aktarPopup = false;
    },

    // başlangıç zamanı değiştirme
    async baslangicZamaniDegis(data) {
      this.baslangicZamani.ID = data.items[0].ID;
      this.baslangicZamani.BASID = data.items[0].BASID;
      this.baslangicZamani.TARIH = new Date(data.items[0].BASLANGICTARIH);
      this.tarihPopup = true;
    },
    async baslangicDegis() {
      this.tarihPopup = false;
      this.baslangicZamani.TARIH = moment(this.baslangicZamani.TARIH).format(
        "YYYY/MM/DD HH:mm:ss"
      );
      var i = 0;
      this.detaySource.forEach(s => {
        if (s.BASID == this.baslangicZamani.BASID) {
          if (s.ID == this.baslangicZamani.ID) {
            if (i == 0) {
              s.BASLANGICTARIH = this.baslangicZamani.TARIH;
              i = i + 1;
            }
          }
        }
      });

      var firstTime = 0;
      var sure_farki = 0;
      var groupType = 0;
      const newTasks = [...this.detaySource];
      newTasks.forEach(or => {
        if (or.BASID == this.baslangicZamani.BASID) {
          sure_farki = Math.floor(60000 * Number(or.FARK).toFixed(2));
          // Başlangıç ve bitiş tarihlerine yazıyorum..
          if (groupType == 0) {
            firstTime = new Date(
              new Date(or.BASLANGICTARIH).getTime() + sure_farki
            );
            or.BTARIH = or.BASLANGICTARIH;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          } else {
            or.BTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
            firstTime = new Date(firstTime).getTime() + sure_farki;
            or.BITTARIH = moment(new Date(firstTime)).format(
              "YYYY-MM-DD HH:mm:ss"
            );
          }
          //görmek için
          groupType = groupType + 1;
        }
      });
      this.detaySource = newTasks;
    },
    closePopup() {
      this.deletePopup = false;
      this.aktarPopup = false;
      this.tarihPopup = false;
    }
  }
};
</script>