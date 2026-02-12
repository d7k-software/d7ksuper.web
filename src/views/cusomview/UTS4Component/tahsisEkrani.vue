<template>
  <div>
    <!-- Tashih Listesi -->
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="tahsisListe"
          :column-auto-width="true"
          :show-borders="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-min-width="50"
          :remote-operations="false"
          :show-row-lines="true"
          :word-wrap-enabled="true"
          column-resizing-mode="widget"
          height="300px"
        >
          <DxFilterRow :visible="false" />
          <DxPaging :page-size="20" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="[20, 50, 100]"
          />
          <DxColumn
            data-field="KOD"
            :caption="$t('tahsisEkrani.gridMain.code')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="AD"
            :caption="$t('tahsisEkrani.gridMain.name')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TEZGAH"
            :caption="$t('tahsisEkrani.gridMain.machine')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MPSNO"
            :caption="$t('tahsisEkrani.gridMain.mpsNo')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="HATAKOD"
            :caption="$t('tahsisEkrani.gridMain.errorCode')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="HATAAD"
            :caption="$t('tahsisEkrani.gridMain.errorName')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="MIKTAR"
            :caption="$t('tahsisEkrani.gridMain.quantity')"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TARIH"
            :caption="$t('tahsisEkrani.gridMain.date')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="VEREN"
            :caption="$t('tahsisEkrani.gridMain.giver')"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ALAN"
            :caption="$t('tahsisEkrani.gridMain.receiver')"
            :allow-editing="false"
          />

          <!-- İşlem Butonu (Bitir) -->
          <DxColumn
            :width="120"
            :caption="$t('tahsisEkrani.gridMain.action')"
            :fixed="true"
            fixed-position="right"
            cell-template="bitirTemplate"
          />

          <template #bitirTemplate="{ data }">
            <vs-button
              class="w-full"
              size="small"
              color="dark"
              type="filled"
              @click="tahsisBitir(data.data)"
            >
              {{ $t("tahsisEkrani.gridMain.finish") }}
            </vs-button>
          </template>
        </DxDataGrid>
      </div>
    </div>
    <!-- Üst Kontroller: Çalışan İş, Kod Seç, Başlat/Bitir -->
    <div class="vx-row mt-4">
      <!-- 1: Çalışan İşi Seç -->
      <div class="vx-col w-full lg:w-4/12">
        <label for="">{{ $t("tahsisEkrani.headers.selectRunningJob") }}</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="openCalisanIsPopup()">
              <a class="flex items-center text-sm">
                <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('tahsisEkrani.headers.selectRunningJob')"
            v-model="selectedCalisanIsText"
            icon-no-border
            class="w-full"
            disabled
            style="background-color: #fff; color: #000"
          />
        </vx-input-group>
      </div>

      <!-- 2: Kod Seç (Uts2BomKodBul - popup ile) -->
      <div class="vx-col w-full lg:w-6/12">
        <label for="">{{ $t("tahsisEkrani.headers.selectCode") }}</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="openKodAramaPopup">
              <a class="flex items-center text-sm">
                <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('tahsisEkrani.headers.selectCode')"
            v-model="kodSearchText"
            icon-no-border
            class="w-full"
            @keyup.enter="openKodAramaPopup"
          />
        </vx-input-group>
      </div>

      <!-- 3: Başlat -->
      <div class="vx-col w-full lg:w-2/12 mt-2">
        <vs-button
          class="w-full mt-5"
          color="success"
          type="filled"
          @click="tahsisBaslat"
        >
          {{ $t("tahsisEkrani.headers.start") }}
        </vs-button>
      </div>

      
    </div>
    <!-- Veri Giriş Alanları -->
    <div class="vx-row mt-4">
      <!-- Üst sıra: Kod, Ad, Miktar, Hata Kodu -->
      <div class="vx-col w-full lg:w-2/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.code") }}</label>
        <vs-input v-model="tahsisForm.kod" class="w-full" disabled />
      </div>
      <div class="vx-col w-full lg:w-5/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.name") }}</label>
        <vs-input v-model="tahsisForm.ad" class="w-full" disabled />
      </div>
      <div class="vx-col w-full lg:w-3/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.machine") }}</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="openTezgahPopup">
              <a class="flex items-center text-sm">
                {{ $t("tahsisEkrani.headers.select") }}
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('tahsisEkrani.headers.machineSelectTitle')"
            v-model="selectedTezgahText"
            icon-no-border
            class="w-full"
            disabled
            style="background-color: #fff; color: #000"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-2/12 mb-3 mt-2">
        <vs-button
          class="w-full mt-5"
          color="dark"
          type="filled"
          @click="clearForm"
        >
          {{ $t("tahsisEkrani.buttons.clear") }}
        </vs-button>
      </div>
    </div>
    <div class="vx-row">
      <!-- Alt sıra: Veren Operatör, Alan Operatör -->
      <div class="vx-col w-full lg:w-3/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.giverOperator") }}</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="openOperatorPopup('veren')">
              <a class="flex items-center text-sm">
                {{ $t("tahsisEkrani.headers.select") }}
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('tahsisEkrani.headers.giverOperator')"
            v-model="selectedVerenOperatorText"
            icon-no-border
            class="w-full"
            disabled
            style="background-color: #fff; color: #000"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full lg:w-3/12 mb-3">
      
      </div>
      <div class="vx-col w-full lg:w-2/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.quantity") }}</label>
        <vs-input v-model="tahsisForm.miktar" type="number" class="w-full" />
      </div>
      <div class="vx-col w-full lg:w-2/12 mb-3">
        <label for="">{{ $t("tahsisEkrani.headers.errorCode") }}</label>
        <vs-input v-model="tahsisForm.hataKod" disabled class="w-full" />
      </div>
      <div class="vx-col w-full lg:w-2/12 mb-3 mt-2">
        <vs-button color="danger" class="w-full mt-5" @click="hataKodlariGetir()">
          {{ $t("tahsisEkrani.headers.selectError") }}
        </vs-button>
      </div>
    </div>

    <!-- Satır Bitir Süre Girişi Popup -->
    <vs-popup
      :title="$t('tahsisEkrani.headers.finishTitle')"
      :active.sync="bitirPopup"
      :width="'400px'"
      style="z-index: 1000 !important"
    >
      <div class="vx-row">
        <div class="vx-col w-full mb-4" v-if="selectedTashihRow">
          <p>
            <strong>{{ $t("tahsisEkrani.headers.code") }}:</strong>
            {{ selectedTashihRow.KOD }} -
            {{ selectedTashihRow.AD }}
          </p>
          <p>
            <strong>{{ $t("tahsisEkrani.headers.machine") }}:</strong>
            {{ selectedTashihRow.TEZGAH }}
          </p>
        </div>
        <div class="vx-col w-full mb-4">
          <label for="">{{ $t("tahsisEkrani.headers.processTime") }}</label>
          <vs-input
            v-model="bitirSure"
            type="number"
            class="w-full"
            :placeholder="$t('tahsisEkrani.headers.processTimePlaceholder')"
          />
        </div>
        <div class="vx-col w-full mb-4">  
          <label for="">{{ $t("tahsisEkrani.headers.receiverOperator") }}</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
        >
          <template slot="prepend">
            <div class="prepend-text" @click="openOperatorPopup('alan')">
              <a class="flex items-center text-sm">
                {{ $t("tahsisEkrani.headers.select") }}
              </a>
            </div>
          </template>
          <vs-input
            :placeholder="$t('tahsisEkrani.headers.receiverOperator')"
            v-model="selectedAlanOperatorText"
            icon-no-border
            class="w-full"
            disabled
            style="background-color: #fff; color: #000"
          />
        </vx-input-group>
        </div>

        <div class="vx-col w-full flex justify-end mt-4">
          <vs-button
            class="mr-3"
            type="border"
            color="warning"
            @click="bitirPopup = false"
          >
            {{ $t("tahsisEkrani.headers.cancel") }}
          </vs-button>
          <vs-button color="success" type="filled" @click="tahsisBitirKaydet">
            {{ $t("tahsisEkrani.headers.finish") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <!-- Operatör Seçim Popup -->
    <vs-popup
      :title="$t('tahsisEkrani.headers.operatorSelectTitle')"
      :active.sync="operatorPopup"
      :width="'50%'"
      style="z-index: 10000 !important"
    >
      <DxDataGrid
        :data-source="operatorOptions"
        :show-borders="true"
        :remote-operations="false"
        :column-auto-width="true"
        :row-alternation-enabled="true"
        :show-row-lines="true"
        height="60vh"
      >
        <DxFilterRow :visible="true" />
        <DxPaging :page-size="20" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="[20, 50, 100]"
        />

        <DxColumn data-field="KOD" :caption="$t('tahsisEkrani.gridMain.code')" :allow-editing="false" />
        <DxColumn data-field="AD" :caption="$t('tahsisEkrani.gridMain.name')" :allow-editing="false" />

        <DxColumn
          :width="90"
          :caption="$t('tahsisEkrani.headers.select')"
          :fixed="true"
          fixed-position="right"
          cell-template="operatorSecTemplate"
        />

        <template #operatorSecTemplate="{ data }">
          <vs-button
            class="w-full"
            size="small"
            color="primary"
            type="filled"
            @click="operatorSec(data.data)"
          >
            {{ $t("tahsisEkrani.headers.select") }}
          </vs-button>
        </template>
      </DxDataGrid>
    </vs-popup>

    <!-- Çalışan İşler Popup -->
    <vs-popup
      :title="$t('tahsisEkrani.headers.runningJobsTitle')"
      :active.sync="calisanIsPopup"
      :width="'70%'"
    >
      <DxDataGrid
        :data-source="calisanIsListe"
        :show-borders="true"
        :remote-operations="false"
        :column-auto-width="true"
        :row-alternation-enabled="true"
        :show-row-lines="true"
        height="60vh"
      >
        <DxFilterRow :visible="true" />
        <DxPaging :page-size="20" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="[20, 50, 100]"
        />

        <!-- Çalışan İş Alanları -->
        <DxColumn data-field="TEZGAH" :caption="$t('tahsisEkrani.gridMain.machine')" :allow-editing="false" />
        <DxColumn data-field="MPSNO" :caption="$t('tahsisEkrani.gridMain.mpsNo')" :allow-editing="false" />
        <DxColumn
          data-field="MAMULSTOKKODU"
          :caption="$t('tahsisEkrani.gridMain.code')"
          :allow-editing="false"
        />
        <DxColumn data-field="AD" :caption="$t('tahsisEkrani.headers.name')" :allow-editing="false" />

        <!-- Seçim Kolonu -->
        <DxColumn
          :width="90"
          :caption="$t('tahsisEkrani.headers.select')"
          :fixed="true"
          fixed-position="right"
          cell-template="calisanSecTemplate"
        />

        <template #calisanSecTemplate="{ data }">
          <vs-button
            class="w-full"
            size="small"
            color="primary"
            type="filled"
            @click="calisanIsSec(data.data)"
          >
            {{ $t("tahsisEkrani.headers.select") }}
          </vs-button>
        </template>
      </DxDataGrid>
    </vs-popup>
    <vs-popup :title="$t('tahsisEkrani.headers.groupTypesTitle')" :active.sync="turlerPopup">
      <div class="vx-row">
        <div
          class="vx-col w-full lg:w-4/12 mt-2 mb-2"
          v-for="tur in grupTurleri"
        >
          <vs-button class="w-full" color="danger" @click="hataKoduAc(tur)">
            {{ tur.KOD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup :title="$t('tahsisEkrani.headers.errorTypesTitle')" :active.sync="prodPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12 mt-3 mb-3" v-for="tur in hatalar">
          <vs-button class="w-full" color="warning" @click="hataSec(tur)">
            {{ tur.KOD }} - {{ tur.AD }}
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- Kod Arama Popup -->
    <vs-popup
      :title="$t('tahsisEkrani.headers.selectCode')"
      :active.sync="kodPopup"
      :width="'70%'"
    >
      <DxDataGrid
        :data-source="kodOptions"
        :show-borders="true"
        :remote-operations="false"
        :column-auto-width="true"
        :row-alternation-enabled="true"
        :show-row-lines="true"
        height="60vh"
      >
        <DxFilterRow :visible="true" />
        <DxPaging :page-size="20" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="[20, 50, 100]"
        />

        <DxColumn data-field="KOD" :caption="$t('tahsisEkrani.gridMain.code')" :allow-editing="false" />
        <DxColumn data-field="AD" :caption="$t('tahsisEkrani.gridMain.name')" :allow-editing="false" />

        <DxColumn
          :width="90"
          :caption="$t('tahsisEkrani.headers.select')"
          :fixed="true"
          fixed-position="right"
          cell-template="kodSecTemplate"
        />

        <template #kodSecTemplate="{ data }">
          <vs-button
            class="w-full"
            size="small"
            color="primary"
            type="filled"
            @click="kodSec(data.data)"
          >
            {{ $t("tahsisEkrani.headers.select") }}
          </vs-button>
        </template>
      </DxDataGrid>
    </vs-popup>
    <!-- Tezgah Seçim Popup -->
    <vs-popup
      :title="$t('tahsisEkrani.headers.machineSelectTitle')"
      :active.sync="tezgahPopup"
      :width="'50%'"
    >
      <DxDataGrid
        :data-source="tezgahOptions"
        :show-borders="true"
        :remote-operations="false"
        :column-auto-width="true"
        :row-alternation-enabled="true"
        :show-row-lines="true"
        height="60vh"
      >
        <DxFilterRow :visible="true" />
        <DxPaging :page-size="20" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="[20, 50, 100]"
        />

        <DxColumn data-field="KOD" :caption="$t('tahsisEkrani.gridMain.code')" :allow-editing="false" />
        <DxColumn data-field="AD" :caption="$t('tahsisEkrani.gridMain.name')" :allow-editing="false" />

        <DxColumn
          :width="90"
          :caption="$t('tahsisEkrani.headers.select')"
          :fixed="true"
          fixed-position="right"
          cell-template="tezgahSecTemplate"
        />

        <template #tezgahSecTemplate="{ data }">
          <vs-button
            class="w-full"
            size="small"
            color="primary"
            type="filled"
            @click="tezgahSec(data.data)"
          >
            {{ $t("tahsisEkrani.headers.select") }}
          </vs-button>
        </template>
      </DxDataGrid>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxFilterRow,
  DxPaging,
  DxPager,
} from "devextreme-vue/data-grid";
import tahsisEkraniMessages from "./tahsisEkrani.js";

export default {
  name: "TashihEkrani",
  components: {
    DxDataGrid,
    DxColumn,
    DxFilterRow,
    DxPaging,
    DxPager,
  },
  props: {
    makine: {
      type: Object,
    },
  },
  data() {
    return {
      tahsisMakine: null,
      tahsisListe: [],
      // Çalışan iş seçimi
      calisanIsPopup: false,
      calisanIsListe: [],
      selectedCalisanIs: null,
      selectedCalisanIsText: "",
      // Kod seçimi (Uts2BomKodBul)
      kodOptions: [],
      selectedKodOption: null,
      kodSearchText: "",
      // Tezgah seçimi (Uts2TumTezgahList)
      tezgahOptions: [],
      tezgahPopup: false,
      // Operatör seçimi (Uts2OprtList)
      operatorOptions: [],
      operatorPopup: false,
      operatorPopupTarget: null, // 'veren' | 'alan'
      // Veri giriş formu (tek object)
      tahsisForm: {
        tezgah: null,
        kod: "",
        ad: "",
        miktar: 0,
        hataKod: "",
        hataAd: "",
        verenOperator: "",
        alanOperator: "",
        altid: 0,
        vrdid: 0,
        mpsno: "",
      },
      selectedTezgahText: "",
      selectedVerenOperatorText: "",
      selectedAlanOperatorText: "",
      //
      grupTurleri: [],
      hatalar: [],
      turlerPopup: false,
      prodPopup: false,
      // Satır bitir işlemi
      bitirPopup: false,
      bitirSure: null,
      selectedTashihRow: null,
      // Kod arama popup
      kodPopup: false,
    };
  },
  created() {
    if (this.$i18n && tahsisEkraniMessages) {
      Object.keys(tahsisEkraniMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, tahsisEkraniMessages[locale]);
      });
    }
    this.tahsisMakine = this.makine;
    this.fetchUts2TashihList();
    this.loadTezgahList();
    this.loadOperatorList();
  },
  methods: {
    resetTashihForm() {
      this.tahsisForm = {
        tezgah: null,
        kod: "",
        ad: "",
        miktar: 0,
        hataKod: "",
        hataAd: "",
        verenOperator: "",
        alanOperator: "",
        altid: 0,
        vrdid: 0,
        mpsno: "",
      };
    },
    clearForm() {
      this.resetTashihForm();
      this.selectedCalisanIs = null;
      this.selectedCalisanIsText = "";
      this.selectedKodOption = null;
      this.kodSearchText = "";
      this.selectedTezgahText = "";
      this.selectedVerenOperatorText = "";
      this.selectedAlanOperatorText = "";
    },
    async fetchUts2TashihList() {
      this.kriterler1 = {
        queryKey: "Uts2TashihList",
        };
        this.$vs.loading();
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            this.$vs.loading.close();
          const satirlar = JSON.parse(response.data.data.dataJson || "[]");
          console.log("Uts2TashihList satirlar:", satirlar);
          this.tahsisListe = satirlar;
        })
        .catch((error) => {
          this.$vs.loading.close && this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.generalError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    openOperatorPopup(target) {
      // target: 'veren' | 'alan'
      this.operatorPopupTarget = target;
      this.operatorPopup = true;
    },
    operatorSec(row) {
      if (!row) return;

      const text = `${row.KOD ? row.KOD.toString().trim() : ""}${
        row.KOD && row.AD ? " - " : ""
      }${row.AD ? row.AD.toString().trim() : ""}`;

      if (this.operatorPopupTarget === "veren") {
        this.tahsisForm.verenOperator = row.KOD;
        this.selectedVerenOperatorText = text;
      } else if (this.operatorPopupTarget === "alan") {
        this.tahsisForm.alanOperator = row.KOD;
        this.selectedAlanOperatorText = text;
      }

      this.operatorPopup = false;
      this.operatorPopupTarget = null;
    },
    loadTezgahList() {
      this.kriterlerTezgah = {
        queryKey: "Uts2TumTezgahList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterlerTezgah)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson || "[]");
          this.tezgahOptions = satirlar;
        })
        .catch((error) => {
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.machineListError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    loadOperatorList() {
      this.kriterlerOprt = {
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterlerOprt)
        .then((response) => {
          const satirlar = JSON.parse(response.data.data.dataJson || "[]");
          this.operatorOptions = satirlar;
        })
        .catch((error) => {
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.operatorListError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    openCalisanIsPopup() {
      this.loadCalisanIsler();
    },
    loadCalisanIsler() {
      this.$vs.loading();
      this.kriterlerCalisan = {
        queryKey: "Uts2TashihCalisanIsler",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterlerCalisan)
        .then((response) => {
          this.$vs.loading.close();
          const satirlar = JSON.parse(response.data.data.dataJson || "[]");
          this.calisanIsListe = satirlar;
          this.calisanIsPopup = true;
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.runningJobsError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    calisanIsSec(row) {
      this.selectedCalisanIs = row;

      const tezgah = row.TEZGAH ? row.TEZGAH.toString().trim() : "";
      const mps = row.MPSNO ? row.MPSNO.toString().trim() : "";
      const kod = row.MAMULSTOKKODU ? row.MAMULSTOKKODU.toString().trim() : "";
      const ad = row.AD ? row.AD.toString().trim() : "";

      // Üstteki inputta gösterilecek text
      this.selectedCalisanIsText = `${tezgah}${tezgah ? " - " : ""}${mps}${
        mps && kod ? " - " : ""
      }${kod}`;

      // Form objesini doldur
      this.tahsisForm.mpsno = mps;
      this.tahsisForm.altid = row.ALTID || 0;
      this.tahsisForm.vrdid = row.VRDID || 0;
      this.tahsisForm.kod = kod;
      this.tahsisForm.ad = ad;
      this.tahsisForm.tezgah = tezgah;
      this.selectedTezgahText = `${tezgah}${tezgah && ad ? " - " : ""}${ad}`;

      this.calisanIsPopup = false;
    },
    openTezgahPopup() {
      this.tezgahPopup = true;
    },
    tezgahSec(row) {
      if (!row) return;

      const kod = row.KOD ? row.KOD.toString().trim() : "";
      const ad = row.AD ? row.AD.toString().trim() : "";

      this.tahsisForm.tezgah = kod;
      this.selectedTezgahText = `${kod}${kod && ad ? " - " : ""}${ad}`;

      this.tezgahPopup = false;
    },

    openKodAramaPopup() {
      const search = (this.kodSearchText || "").toUpperCase().trim();
      if (!search || search.length < 3) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.minCharsForSearch"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "Uts2BomKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          this.kodOptions = JSON.parse(res.data.data.dataJson || "[]");
          this.kodPopup = true;
        })
        .catch((error) => {
          this.$vs.loading.close && this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.codeListError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    kodSec(row) {
      if (!row) return;
      this.selectedKodOption = row;
      // Formu kod/ad ile doldur
      this.tahsisForm.kod = row.KOD ? row.KOD.toString().trim() : "";
      this.tahsisForm.ad = row.AD ? row.AD.toString().trim() : "";
      // Üstteki arama inputunda da göster
      this.kodSearchText = `${this.tahsisForm.kod}${
        this.tahsisForm.kod && this.tahsisForm.ad ? " - " : ""
      }${this.tahsisForm.ad}`;
      this.kodPopup = false;
    },
    tahsisBitir(row) {
      // Satır bitir popup'ı için seçili satırı ata
      this.selectedTashihRow = row;
      this.bitirSure = null;
      this.bitirPopup = true;
    },
    async tahsisBitirKaydet() {
      if (!this.selectedTashihRow || !this.selectedTashihRow.TAHSISID) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.errorTitle"),
          text: this.$t("tahsisEkrani.messages.finishRecordNotFound"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.tahsisForm.alanOperator) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.receiverRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      const sure = parseFloat(this.bitirSure);
      if (isNaN(sure) || sure <= 0) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.timeInvalid"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.selectedTashihRow.TAHSISID.toString(), // @KRITER1 -> @tahsisId
        metin2: sure.toString(), // @KRITER2 -> @islemSure (dk)
        metin3: this.tahsisForm.alanOperator, // @KRITER3 -> @alanOperator  
        queryKey: "Uts2TashihBitir",
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status === 200) {
            this.$vs.notify({
              title: this.$t("tahsisEkrani.messages.successTitle"),
              text: this.$t("tahsisEkrani.messages.finishSuccess"),
              color: "success",
              position: "top-center",
            });
            // Listeyi yenile
            this.fetchUts2TashihList();
            // Popup ve geçici alanları temizle
            this.bitirPopup = false;
            this.bitirSure = null;
            this.selectedTashihRow = null;
          }
        })
        .catch((error) => {
          this.$vs.loading.close && this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tahsisEkrani.messages.errorTitle"),
            text:
              (error.response && error.response.data) ||
              this.$t("tahsisEkrani.messages.generalError"),
            color: "danger",
            position: "top-center",
          });
        });
    },
    async tahsisBaslat() {
      // Zorunlu alan kontrolleri
      if (!this.tahsisForm.tezgah) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.startMachineRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

    
      if(this.tahsisForm.hataKod==null || this.tahsisForm.hataKod=="") {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.startErrorCodeRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.tahsisForm.kod) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.startCodeRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.tahsisForm.miktar || this.tahsisForm.miktar <= 0) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.startQuantityInvalid"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (!this.tahsisForm.verenOperator ) {
        this.$vs.notify({
          title: this.$t("tahsisEkrani.messages.warningTitle"),
          text: this.$t("tahsisEkrani.messages.startGiverRequired"),
          color: "warning",
          position: "top-center",
        });
        return;
        }
      // başlatmak istediğinize emin misiniz?
      this.$vs.dialog({
        title: this.$t("tahsisEkrani.dialogs.startWarningTitle"),
        text: this.$t("tahsisEkrani.dialogs.startWarningText"),
        color: "warning",
        acceptText: this.$t("tahsisEkrani.dialogs.startWarningAccept"),
        cancelText: this.$t("tahsisEkrani.dialogs.startWarningCancel"),
        accept: async () => {
          // başlat
          // Uts2TashihBaslat sorgusuna istek
        this.$vs.loading();
        this.kriterler1 = {
            metin1: this.tahsisForm.tezgah, // @KRITER1 -> @tzg
            metin2: this.tahsisForm.altid.toString(), // @KRITER2 -> @altId
            metin3: this.tahsisForm.vrdid.toString(), // @KRITER3 -> @vrdId
            metin4: this.tahsisForm.mpsno, // @KRITER4 -> @mpsno
            metin5: this.tahsisForm.kod, // @KRITER5 -> @kod
            metin6: this.tahsisForm.hataKod || "", // @KRITER6 -> @hataKod
            metin7: this.tahsisForm.miktar.toString(), // @KRITER7 -> @miktar
            metin8: this.tahsisForm.verenOperator, // @KRITER8 -> @veren 
            queryKey: "Uts2TashihBaslat",
        };

        this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
            this.$vs.loading.close();
            if (response.status === 200) {
                this.$vs.notify({
                title: this.$t("tahsisEkrani.messages.successTitle"),
                text: this.$t("tahsisEkrani.messages.startSuccess"),
                color: "success",
                position: "top-center",
                });
                // Listeyi yenile ve formu temizle
                this.fetchUts2TashihList();
                this.clearForm();
            }
            })
            .catch((error) => {
            this.$vs.loading.close && this.$vs.loading.close();
            this.$vs.notify({
                title: this.$t("tahsisEkrani.messages.errorTitle"),
                text:
                  (error.response && error.response.data) ||
                  this.$t("tahsisEkrani.messages.generalError"),
                color: "danger",
                position: "top-center",
            });
            });
            },
        });

      
    },
    tahsisGenelBitir() {
      console.log("Genel Bitir tıklandı", {
        calisanIs: this.selectedCalisanIs,
        kod: this.selectedKodOption,
      });
    },
    async hataKodlariGetir() {
      this.kriterler1 = {
        queryKey: "Uts2RetBldHataGrupList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.grupTurleri = JSON.parse(res.data.data.dataJson);
          this.turlerPopup = true;
        });
    },
    async hataSec(row) {
      this.tahsisForm.hataKod = row.KOD;
      this.tahsisForm.hataAd = row.AD;
      this.prodPopup = false;
    },
    async hataTemizle() {
      this.tahsisForm.hataAd = "";
      this.tahsisForm.hataKod = "";
    },
    async hataKoduAc(satir) {
      this.turlerPopup = false;

      this.kriterler1 = {
        metin1: satir.KOD,
        queryKey: "Uts2RetBldHataList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.hatalar = JSON.parse(res.data.data.dataJson);
          this.prodPopup = true;
        });
    },
  },
};
</script>
