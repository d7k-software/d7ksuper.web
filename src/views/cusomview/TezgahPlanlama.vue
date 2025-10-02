<template>
  <div>
    <b-tabs v-model="activeTabIndex">
      <b-tab title="İş Listesi" key="0">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-3/12">
            <vs-select
              autocomplete
              class="w-full"
              label="Tezgahlar"
              v-model="selectedTezgah"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in tezgahlar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button class="w-full mt-6" color="success" @click="listele()"
              >Listele
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              class="w-full mt-6"
              color="warning"
              @click="isEmriListele()"
              >İş Emri Listele
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button class="w-full mt-6" color="danger" @click="ListeKaydet()"
              >Kaydet
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <div style="height: 60vh; overflow: auto">
              <table class="table table-sm vr-cols" style="width: 100%">
                <thead>
                  <tr>
                    <th style="width: 110px">Durum</th>
                    <th style="width: 80px">Sıra</th>
                    <th>İş Emri No</th>
                    <th>Kod</th>
                    <th>Ad</th>
                    <th style="width: 120px; text-align: right">Miktar</th>
                    <th style="width: 120px; text-align: right">Üretilen</th>
                    <th style="width: 120px; text-align: right">Bakiye</th>
                    <th>İş Emri Notu</th>
                    <th style="width: 80px">İşlemler</th>
                  </tr>
                </thead>
                <draggable
                  tag="tbody"
                  :list="mainRows"
                  :move="onBtMove"
                  @end="onBtEnd"
                >
                  <tr
                    v-for="(item, idx) in mainRows"
                    :key="
                      item.__key || item.MPSNO + '-' + (item.SATIRNO || idx)
                    "
                    style="cursor: grab"
                  >
                    <td>
                      <vs-chip v-if="item.DURUM == 1" color="success"
                        >Çalışıyor</vs-chip
                      >
                    </td>
                    <td style="text-align: right">{{ item.SATIRNO }}</td>
                    <td>{{ item.MPSNO }}</td>
                    <td>{{ item.KOD }}</td>
                    <td>{{ item.AD }}</td>
                    <td style="text-align: right">{{ item.MPSMIK }}</td>
                    <td style="text-align: right">{{ item.URTMIK }}</td>
                    <td style="text-align: right">{{ item.BAK }}</td>
                    <td>{{ item.ACK }}</td>
                    <td>
                      <div style="display: flex; gap: 6px">
                        <vs-button
                          type="filled"
                          color="primary"
                          size="small"
                          @click.stop="islemTiklandi(item)"
                          >Değiştir</vs-button
                        >
                        <vs-button
                          type="filled"
                          color="danger"
                          size="small"
                          :disabled="Number(item.DURUM) !== 0"
                          @click.stop="deleteMainRow(item)"
                          >Sil</vs-button
                        >
                      </div>
                    </td>
                  </tr>
                </draggable>
              </table>
            </div>
          </div>
        </div>
      </b-tab>
      <b-tab title="Detay" title-link-class="disabled-tab">
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-4/12">
            <vs-button class="w-full" color="danger" @click="tabback()"
              >Geri
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-4/12">
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12"><span>Statü</span></div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  v-model="isEmri.statu"
                  placeholder="İş Emri Statusü"
                />
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12"><span>Tarih</span></div>
              <div class="vx-col w-full lg:w-9/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-5/12">
                    <datepicker
                      v-model="isEmri.baslangicTarih"
                      :language="languages.tr"
                      :format="format"
                      monday-first
                    ></datepicker>
                  </div>
                  <div
                    class="vx-col w-full lg:w-2/12"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: center;
                    "
                  >
                    →
                  </div>
                  <div class="vx-col w-full lg:w-5/12">
                    <datepicker
                      v-model="isEmri.bitisTarih"
                      :language="languages.tr"
                      :format="format"
                      monday-first
                    ></datepicker>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12"><span>Parça Kodu</span></div>
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  v-model="isEmri.parcaKod"
                  placeholder="Parça Kodu"
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-8/12">
            <div class="vx-row mt-3">
              <div class="vx-col w-full">
                <vs-checkbox v-model="isEmri.ayniGrup"
                  >Aynı gruptaki tüm tezgahlarda ara</vs-checkbox
                >
              </div>
            </div>
            <div class="vx-row mt-3">
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  class="w-full"
                  color="success"
                  @click="detayListele()"
                  >Listele</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  class="w-full"
                  color="warning"
                  :disabled="!detaySelected"
                  @click="secileniAktar()"
                  >Aktar</vs-button
                >
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button class="w-full" color="danger" @click="temizle()"
                  >Temizle
                </vs-button>
              </div>
            </div>
          </div>
        </div>
        <div class="vx-row mt-3" style="height: 65vh">
          <div class="vx-col w-full">
            <b-table
              ref="detayTable"
              :items="detayRows"
              :fields="detayFields"
              selectable
              select-mode="single"
              @row-selected="onDetayRowSelected"
              small
              hover
              responsive
              sticky-header="60vh"
              table-class="vr-cols"
            >
              <template #cell(ACTIONS)="{ item }">
                <vs-button
                  type="filled"
                  color="primary"
                  size="small"
                  @click.stop="islemTiklandi(item)"
                  >Değiştir</vs-button
                >
              </template>
            </b-table>
          </div>
        </div>
      </b-tab>
    </b-tabs>
    <vs-popup title="Güncelle" :active.sync="miktarPopup">
      <div v-if="selectedActionRow">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12"><strong>EVRAKNO</strong></div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.EVRAKNO }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12"><strong>MPSMIK</strong></div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.MPSMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12"><strong>URTMIK</strong></div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.URTMIK }}
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12"><strong>BAK</strong></div>
          <div class="vx-col w-full lg:w-8/12">{{ selectedActionRow.BAK }}</div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-4/12"><strong>ORAN</strong></div>
          <div class="vx-col w-full lg:w-8/12">
            {{ selectedActionRow.ORAN }}
          </div>
        </div>
        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-4/12">
            <strong>Yeni Miktar</strong>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input type="number" class="w-full" v-model="yeniMiktar" />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-button class="w-full" color="primary" @click="onGuncelleClick">
              Miktar Güncelle
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full lg:w-8/12">
            <strong>Yeni Not</strong>
            <vs-textarea class="w-full" v-model="yeniNot" />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-button
              class="w-full mt-6"
              color="primary"
              @click="onGuncelleNot"
            >
              Not Güncelle
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-6">
          <div class="vx-col w-full lg:w-6/12"></div>
          <div class="vx-col w-full lg:w-6/12">
            <vs-button
              class="w-full"
              color="danger"
              @click="miktarPopup = false"
              >Kapat</vs-button
            >
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import { BTabs, BTab, BTable } from "bootstrap-vue";
import draggable from "vuedraggable";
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
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxRowDragging,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import moment from "moment";
export default {
  components: {
    BTable,
    draggable,
    Datepicker,
    BTabs,
    BTab,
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
    DataSource,
    ArrayStore,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxRowDragging,
    moment,
  },
  data() {
    return {
      languages: lang,
      format: "dd/MM/yyyy",
      activeTabIndex: 0,
      pageSizes: [50, 100, 200, 500],
      filterBuilderPopupPosition: {
        of: window,
        at: "top",
        my: "top",
        offset: { y: 10 },
      },
      tezgahlar: [],
      selectedTezgah: null,
      durumLookup: [
        { value: 1, text: "Aktif" },
        { value: 0, text: "Pasif" },
      ],
      satirNoOptions: [],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      mainRows: [],
      mainFields: [
        { key: "DURUM", label: "Durum" },
        { key: "SATIRNO", label: "Sıra" },
        { key: "MPSNO", label: "İş Emri No" },
        { key: "KOD", label: "Kod" },
        { key: "AD", label: "Ad" },
        { key: "MPSMIK", label: "Miktar" },
        { key: "URTMIK", label: "Üretilen" },
        { key: "BAK", label: "Bakiye" },
        { key: "ACK", label: "İş Emri Notu" },
      ],
      detayRows: [],
      detayFields: [
        { key: "STATUS", label: "Durum" },
        { key: "SRNUM", label: "Sıra" },
        { key: "MPSNO", label: "İş Emri No" },
        { key: "JOBNO", label: "Job No" },
        { key: "KOD", label: "Kod" },
        { key: "AD", label: "Ad" },
        { key: "MPSMIK", label: "Miktar" },
        { key: "URTMIK", label: "Üretilen" },
        { key: "BAK", label: "Bakiye" },
        { key: "ACTIONS", label: "İşlemler" },
      ],
      selectedActionRow: null,
      selectedActionOriginalRow: null,
      selectedActionSource: null,
      miktarPopup: false,
      detaySelected: null,
      isEmri: {
        statu: "",
        baslangicTarih: "",
        bitisTarih: "",
        parcaKod: "",
        ayniGrup: false,
      },
      yeniMiktar: null,
      yeniNot: "",
    };
  },
  methods: {
    async tabback() {
      this.activeTabIndex = 0;
    },

    async temizle() {
      this.isEmri = {
        statu: "",
        baslangicTarih: "",
        bitisTarih: "",
        parcaKod: "",
        ayniGrup: false,
      };
    },
    async ListeKaydet() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Onay",
        text: "İş Listesi Kaydetilecek Onaylıyor musunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          var sendRows = [];
          for (var i = 0; i < this.mainRows.length; i++) {
            var row = {
              JOBNO: this.mainRows[i].JOBNO,
              MPSNO: this.mainRows[i].MPSNO,
              DURUM: this.mainRows[i].DURUM,
              SIRA: this.mainRows[i].SATIRNO,
            };
            sendRows.push(row);
          }

          this.$vs.loading();

          this.kriterler1 = {
            metin1: JSON.stringify(sendRows),
            metin2: this.selectedTezgah,
            queryKey: "TezgahPlanlamaPlanKaydet",
          };

          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var cevap = satirlar[0];
                  if (cevap.SONUC == 0) {
                    this.$vs.notify({
                      title: "Hata",
                      text: cevap.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  } else if (cevap.SONUC == 1) {
                    this.$vs.notify({
                      title: "Başarılı",
                      text: "İş Listesi Kaydedildi.",
                      color: "success",
                      position: "top-center",
                    });
                    this.mainRows = [];
                    this.detayRows = [];
                    this.detaySelected = null;
                    this.isEmri = {
                      statu: "",
                      baslangicTarih: "",
                      bitisTarih: "",
                      parcaKod: "",
                      ayniGrup: false,
                    };
                    await this.listele();
                  } else {
                    this.$vs.notify({
                      title: "Hata",
                      text: "Beklenmeyen Hata Oluştu.",
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data.Message,
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    onDetaySelectionChanged(e) {
      this.detaySelected =
        e && e.selectedRowsData && e.selectedRowsData.length
          ? e.selectedRowsData[0]
          : null;
    },
    onDetayRowSelected(selection) {
      this.detaySelected = selection && selection.length ? selection[0] : null;
    },
    async refreshMainGrid() {
      try {
        await this.$nextTick();
        var grid = this.$refs.grid && this.$refs.grid.instance;
        if (!grid) return;
        grid.refresh();
        grid.updateDimensions();
      } catch {}
    },
    onBtMove(e) {
      // yalnızca DURUM==0 olanlar sürüklenebilsin (tip dönüşümü ile)
      var itm = e.draggedContext && e.draggedContext.element;
      return itm && Number(itm.DURUM) === 0;
    },
    onBtEnd() {
      // sadece DURUM==0 olanları sıraya göre 1..N yap, diğerleri rezervli
      var reserved = new Set(
        (this.mainRows || [])
          .filter((r) => r.DURUM !== 0)
          .map((r) => Number(r.SATIRNO))
          .filter((n) => !isNaN(n))
      );
      var zeros = (this.mainRows || []).filter((r) => r.DURUM === 0);
      var next = 1;
      for (var i = 0; i < zeros.length; i++) {
        while (reserved.has(next)) next++;
        zeros[i].SATIRNO = next++;
      }
    },
    async onGuncelleNot() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Not Güncelle",
        text: "Not Kısmını Güncellemek istiyor musunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.selectedTezgah,
            metin2: this.selectedActionRow.EVRAKNO,
            metin3: this.yeniNot,
            queryKey: "TezgahPlanlamaMpsNotKaydet",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                // Güncelleme başarılı → kaynak satırı güncelle
                var original = this.selectedActionOriginalRow;
                if (original) {
                  original.ACK = this.yeniNot;
                }
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Not güncellendi.",
                  color: "success",
                  position: "top-center",
                });
                this.miktarPopup = false;
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data.Message,
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    async onGuncelleClick() {
      if (!this.selectedActionRow) return;
      if (this.yeniMiktar == null || this.yeniMiktar == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Miktar boş olamaz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Onay",
        text: "Miktarı güncellemek istediğinize emin misiniz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.selectedActionRow.EVRAKNO,
            metin2: this.yeniMiktar.toString(),
            metin3: this.selectedActionRow.URTMIK.toString(),
            queryKey: "TezgahPlanlamaMiktarGuncelle",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                var satirlar = JSON.parse(response.data.data.dataJson);
                if (satirlar.length > 0) {
                  var cevap = satirlar[0];
                  if (cevap.SONUC == 1) {
                    // Güncelleme başarılı → kaynak satırı güncelle
                    var original = this.selectedActionOriginalRow;
                    if (original) {
                      var newMps = Number(this.yeniMiktar);
                      var urt = Number(
                        original.URTMIK || this.selectedActionRow.URTMIK || 0
                      );
                      var newBak = newMps - urt;
                      original.MPSMIK = newMps;
                      original.BAK = newBak;
                    }
                    this.$vs.notify({
                      title: "Başarılı",
                      text: "Miktar güncellendi.",
                      color: "success",
                      position: "top-center",
                    });
                    this.miktarPopup = false;
                  } else {
                    this.$vs.notify({
                      title: "Hata",
                      text: cevap.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data.Message,
                color: "red",
                position: "top-center",
              });
            });
        },
      });
    },
    async islemTiklandi(row) {
      // Kaynağı ve orijinal referansı tut
      this.yeniNot = "";
      this.yeniMiktar = 0;
      this.selectedActionOriginalRow = row;
      this.selectedActionSource =
        this.mainRows && this.mainRows.indexOf(row) !== -1 ? "main" : "detay";
      this.kriterler1 = {
        metin1: row.MPSNO,
        queryKey: "TezgahPlanlamaMiktarAc",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              this.selectedActionRow = satirlar[0];
              this.miktarPopup = true;
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    deleteMainRow(item) {
      if (!item || Number(item.DURUM) !== 0) return;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Silme Onayı",
        text: "Seçili satırı silmek istiyor musunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          // Satırı düşür
          var rows = Array.isArray(this.mainRows) ? this.mainRows.slice() : [];
          var idx = rows.indexOf(item);
          if (idx >= 0) rows.splice(idx, 1);
          this.mainRows = rows;

          // Kalan DURUM==0 için SATIRNO yeniden ata, rezervleri atla
          var reserved = new Set(
            (this.mainRows || [])
              .filter((r) => r.DURUM !== 0)
              .map((r) => Number(r.SATIRNO))
              .filter((n) => !isNaN(n))
          );
          var zeros = (this.mainRows || []).filter((r) => r.DURUM === 0);
          var next = 1;
          for (var i = 0; i < zeros.length; i++) {
            while (reserved.has(next)) next++;
            zeros[i].SATIRNO = next++;
          }
        },
      });
    },

    async secileniAktar() {
      // TezgahPlanlamaMpsAktar
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedTezgah,
        metin2: this.detaySelected.MPSNO,
        metin3: this.detaySelected.JOBNO,
        queryKey: "TezgahPlanlamaMpsAktar",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var cevap = satirlar[0];
              if (cevap.SONUC == 1) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Seçilen satır aktarıma uygun.",
                  color: "success",
                  position: "top-center",
                });
                try {
                  var row = this.detaySelected;
                  if (!row) return;

                  this.$vs.dialog({
                    type: "confirm",
                    color: "warning",
                    title: "Aktarım",
                    text: "Seçilen satırı ana listeye aktarmak istiyor musunuz?",
                    acceptText: "Evet",
                    cancelText: "Vazgeç",
                    accept: async () => {
                      // Ana liste: mainRows üzerinde çalış
                      var mainRows = Array.isArray(this.mainRows)
                        ? this.mainRows.slice()
                        : [];
                      var exists = mainRows.some(
                        (r) => String(r.MPSNO) === String(row.MPSNO)
                      );
                      if (!exists) {
                        var currentMax = 0;
                        for (var i = 0; i < mainRows.length; i++) {
                          var n = Number(mainRows[i].SATIRNO);
                          if (!isNaN(n) && n > currentMax) currentMax = n;
                        }
                        var copy = { ...row };
                        copy.__key = `new-${Date.now()}-${Math.random()}`;
                        copy.SATIRNO = Number(currentMax) + 1;
                        // Aktarılan kayıt mutlaka sürüklenebilir olmalı
                        copy.DURUM = 0;
                        mainRows.push(copy);
                        this.mainRows = mainRows;
                      }

                      // Detay listesinden kaldır
                      var detayRows = Array.isArray(this.detayRows)
                        ? this.detayRows.slice()
                        : [];
                      var idx = detayRows.findIndex(
                        (r) =>
                          r === row ||
                          (String(r.MPSNO) === String(row.MPSNO) &&
                            String(r.JOBNO || "") === String(row.JOBNO || ""))
                      );
                      if (idx >= 0) {
                        detayRows.splice(idx, 1);
                        this.detayRows = detayRows;
                      }

                      this.detaySelected = null;
                    },
                  });
                } catch (e) {}
              } else {
                this.$vs.notify({
                  title: "Hata",
                  text: cevap.ACIKLAMA,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async detayListele() {
      // en az 1 tane kriter seçilmeli
      if (
        this.isEmri.statu == "" &&
        this.isEmri.baslangicTarih == "" &&
        this.isEmri.bitisTarih == "" &&
        this.isEmri.parcaKod == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "En az 1 tane kriter seçilmeli",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedTezgah,
        metin2: this.isEmri.ayniGrup ? "1" : "0", // false 0 true 1
        metin3: this.isEmri.statu == "" ? null : this.isEmri.statu,
        metin4:
          this.isEmri.baslangicTarih == ""
            ? null
            : moment(this.isEmri.baslangicTarih).format("YYYY/MM/DD"),
        metin5:
          this.isEmri.bitisTarih == ""
            ? null
            : moment(this.isEmri.bitisTarih).format("YYYY/MM/DD"),
        metin6: this.isEmri.parcaKod == "" ? null : this.isEmri.parcaKod,
        queryKey: "TezgahPlanlamaMpsList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.detayDataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.detayRows = satirlar;
            this.dataSource.reload();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async isEmriListele() {
      if (this.selectedTezgah == null || this.selectedTezgah == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah seçilmedi",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.activeTabIndex = 1;
    },
    async listele() {
      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.selectedTezgah,
        queryKey: "TezgahPlanlamaIsListesi",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            console.log(satirlar);
            // Sadece DURUM=0 satırlar için seçenek sayısı
            var countZero = satirlar.filter((x) => x.DURUM === 0).length;
            this.satirNoOptions = Array.from(
              { length: countZero },
              (_, i) => i + 1
            );
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.mainRows = satirlar;
            this.$nextTick(() => {
              this.refreshMainGrid();
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async tezgahListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "TezgahListesiGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            this.tezgahlar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    onDragStart(e) {
      if (!e || !e.itemData) return;
      if (e.itemData.DURUM !== 0) e.cancel = true;
    },
    onReorder(e) {
      try {
        var grid = this.$refs.grid && this.$refs.grid.instance;
        var ds = this.dataSource && this.dataSource.store();
        if (!grid || !ds) return;
        var allVisible = grid.getVisibleRows().map((r) => r.data);
        var zeroVisible = allVisible.filter((r) => r && r.DURUM === 0);
        var fromItem = e.itemData;
        if (!fromItem || fromItem.DURUM !== 0) return;
        var fromIdx = zeroVisible.indexOf(fromItem);
        if (fromIdx < 0) return;
        var toIdxZero = allVisible
          .slice(0, Math.min(e.toIndex, allVisible.length))
          .filter((r) => r && r.DURUM === 0).length;
        // dropping above target; adjust index when moving downward
        if (e.toIndex > e.fromIndex) toIdxZero = Math.max(0, toIdxZero - 1);

        var rows = ds._array ? ds._array.slice() : [];
        var groupZero = rows
          .filter((r) => r.DURUM === 0)
          .sort((a, b) => (a.SATIRNO || 0) - (b.SATIRNO || 0));
        var other = rows.filter((r) => r.DURUM !== 0);
        var currentIdx = groupZero.indexOf(fromItem);
        if (currentIdx < 0) return;
        var item = groupZero.splice(currentIdx, 1)[0];
        var target = Math.max(0, Math.min(groupZero.length, toIdxZero));
        groupZero.splice(target, 0, item);
        // Re-number DURUM=0 rows skipping numbers already used by DURUM!=0
        var reserved = new Set(
          other.map((r) => Number(r.SATIRNO)).filter((n) => !isNaN(n))
        );
        var nextNum = 1;
        for (var i = 0; i < groupZero.length; i++) {
          while (reserved.has(nextNum)) nextNum++;
          groupZero[i].SATIRNO = nextNum++;
        }
        var newRows = other.concat(groupZero);
        this.dataSource = new DataSource({
          store: new ArrayStore({ data: newRows }),
        });
        this.refreshMainGrid();
      } catch {}
    },
  },
  created() {
    this.tezgahListesiGetir();
  },
};
</script>

<style>
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
.vr-cols thead th,
.vr-cols tbody td {
  border-right: 1px solid #e0e0e0 !important;
}
.vr-cols thead th {
  background-color: #343a40 !important;
  color: #ffffff !important;
  font-size: 14px !important;
  padding-top: 10px !important;
  padding-bottom: 10px !important;
}
.vr-cols thead th:last-child,
.vr-cols tbody td:last-child {
  border-right: none !important;
}
/* Satır yüksekliği/padding */
.vr-cols tbody tr {
  height: 44px;
}
.vr-cols tbody td {
  padding-top: 10px !important;
  padding-bottom: 10px !important;
}
</style>
