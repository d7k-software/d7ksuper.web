<template>
  <div class="flex flex-col overflow-hidden" style="margin: 0px">
    <!-- Ana kapsayıcı -->
    <div class="vx-row w-full" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <!-- Tezgah Seçimi - Tezgahlar -->

        <div class="vx-row w-full" style="margin-left: auto; margin-right: auto">
          <!-- vs-select yerleştirildi -->
          <!-- <vs-select ref="tezgahSelect" :options="tezgahlar" autocomplete
            class="selectExample flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
            size="small" loading clearable v-model="TBL0.Tezgah" style="width: 100%" @change="TezgahSecimEvent">
            >
            <vs-select-item :key="index" :value="item.KOD" :text="item.KOD" v-for="(item, index) in tezgahlar" />
          </vs-select> -->

          <vx-input-group
            class=" flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
            style="border-radius: 0 !important;">
            <div
              class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-1"
              style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
              Tezgah
            </div>
            <template slot="prepend">
              <div class="prepend-text flex items-end justify-center w-10">
                <a href="#" @click="
                  secimAc('Tezgah Seçim', 'Uts3TezgahKontrol', 'Tezgah', 'popup-sm')
                  " class="flex items-end text-sm" style="padding-bottom: 2.5px;">
                  <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
                </a>
              </div>
            </template>
            <vs-input placeholder="" v-model="TBL0.Tezgah" class="w-full" size="small" @keyup.enter="TezgahSecimEvent"
              @blur="TezgahSecimEvent" />

          </vx-input-group>

        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <vx-input-group
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="border-radius: 0 !important;">
          <div
            class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-1"
            style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
            Vardiya
          </div>
          <template slot="prepend">
            <div class="prepend-text flex items-end justify-center w-10">
              <a href="#" @click="secimAc('Vardiya Seçim', 'Uts3VardiyaKontrol', 'Vardiya', 'popup-sm')"
                class="flex items-end text-sm" style="padding-bottom: 2.5px;">
                <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
              </a>
            </div>
          </template>
          <vs-input placeholder="" v-model="TBL0.Vardiya" class="w-full" size="small" @keyup.enter="VardiyaSecimEvent"
            @blur="VardiyaSecimEvent" />
        </vx-input-group>

      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12">
        <vx-input-group
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="border-radius: 0 !important;">
          <div
            class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-1"
            style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
            Operatör
          </div>
          <template slot="prepend">
            <div class="prepend-text flex items-end justify-center w-10">
              <a href="#" @click="secimAc('Operatör Seçim', 'Uts3OperatorKontrol', 'Operator', 'popup-sm')"
                class="flex items-end text-sm" style="padding-bottom: 2.5px;">
                <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
              </a>
            </div>
          </template>
          <vs-input placeholder="" v-model="TBL0.Operator" class="w-full" size="small" @keyup.enter="() => checkOperatorValid('Operator')" @blur="() => checkOperatorValid('Operator')" />
        </vx-input-group>

      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-3/12"></div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnVardiyaBaslat" color="#EA5455" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Vardiya<br />Başlat
          </div>
        </vs-button>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnVardiyaBitir" color="#EA5455" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Vardiya<br />Bitir
          </div>
        </vs-button>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button block @click="btnDigerOperatorler" color="#7367F0" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Diğer<br />Operatörler
          </div>
        </vs-button>
      </div>
    </div>

    <div class="vx-row w-full mt-1" style="margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 flex flex-wrap gap-1 justify-center p-1">

      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">

      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Mps Numarası
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->
      <div class="vx-col w-full md:w-4/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Ürün Stok Kodu / Adı
        </div>

      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Vardiya<br />Üretim Miktarı
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          İş Emri<br /> Miktarı
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Üretilen<br /> Miktar
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;">
          Bakiye <br /> Miktar
        </div>
      </div>

    </div>
    <div class="vx-row w-full mt-1" :style="{
      'background-color': selectedOption1 ? '#DFDBE5' : '#F8F8F8'
    }" style="margin-left: auto; margin-right: auto ;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 ">
        <div class="vx-row w-full flex items-center justify-between"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; flex-wrap: nowrap; height: 100%;">
          <div
            class="flex flex-row items-center justify-start leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
            style="flex-shrink: 0;">
            MPS 1
          </div>
          <vs-checkbox class="vs-checkbox-lg" v-model="selectedOption1" label="Seçenek 1" value="option1"
            color="#7367F0" @change="handleCheckboxClick('option1')" />
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important;">
          <vs-input placeholder="" v-model="barcodeCode1" class="w-full" size="small" @keyup.enter="BarkodCikis(1)" />
        </vx-input-group>

        <div>

        </div>
      </div>


      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.MPSNO_1 }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.KOD_1 }} - {{ TBL1.AD_1 }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.VAR_URT_MIK_1 }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_1 }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.URT_MIK_1 }}
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_1 - TBL1.URT_MIK_1 }}
        </div>
      </div>
    </div>

    <div class="vx-row w-full mt-1" :style="{ 'background-color': selectedOption2 ? '#DFDBE5' : '#F8F8F8' }"
      style="margin-left: auto; margin-right: auto ;">
      <!-- 1. sütun: 1 birim -->
      <div class="vx-col w-full md:w-2/12 ">
        <div class="vx-row w-full flex items-center justify-between"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; flex-wrap: nowrap; height: 100%;">
          <div
            class="flex flex-row items-center justify-start leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
            style="flex-shrink: 0;">
            MPS 2
          </div>
          <vs-checkbox class="vs-checkbox-lg" v-model="selectedOption2" label="Seçenek 2" value="option2"
            color="#7367F0" @change="handleCheckboxClick('option2')" />
        </div>
      </div>

      <!-- 2. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important;">
          <vs-input placeholder="" v-model="barcodeCode2" class="w-full" size="small" @keyup.enter="BarkodCikis(2)" />
        </vx-input-group>

        <div>

        </div>
      </div>


      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.MPSNO_2 }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C; height: 100%; display: flex; align-items: center;">
          {{ TBL1.KOD_2 }} - {{ TBL1.AD_2 }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.VAR_URT_MIK_2 }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_2 }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.URT_MIK_2 }}
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="margin-left: auto; margin-right: auto; color: #2C2C2C;font-size: 18px !important;">
          {{ TBL1.MPS_MIK_2 - TBL1.URT_MIK_2 }}
        </div>
      </div>
    </div>

    <div class="vx-row w-full mt-1"
      style="height: 150px ; margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">

    </div>
    <div class="vx-row w-full mt-1"
      style="height: 50px ; margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">

    </div>

    <div class="vx-row w-full mt-1"
      style="height: auto ; margin-left: auto; margin-right: auto ; background-color: #E2E2E2;">

      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button @click="btnMpsBaslatBitir" color="#675DD8" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Mps<br />Başlat / <br />Bitir
          </div>
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1">
        <vs-button @click="btnUrunEtiketiAl" color="#675DD8" class="w-full h-full px-1 py-1">
          <div
            class="flex flex-col items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center">
            Ürün<br />Etiketi<br />Al
          </div>
        </vs-button>
      </div>
    </div>


    <vs-popup class="holamundo" :class="popupBoyut" :title="popupBaslik" :active.sync="popupKodAd"
      style="z-index: 10 !important">
      <div class="vx-row">
        <div class="popup-grid-container">
          <DxDataGrid ref="kodAdGrid" :key="dataSourceKodAdKey" :data-source="dataSourceKodAd"
            :allow-column-reordering="true" :show-borders="true" :show-row-lines="true" :remote-operations="false"
            column-resizing-mode="widget" :column-min-width="50">
            <!-- Satır seçimi -->
            <DxSelection mode="single" />
            <DxFilterRow :visible="false" />

            <!-- Sayfalama kapalı -->
            <DxPaging :enabled="false" />

            <!-- Arama paneli -->
            <DxSearchPanel :visible="true" :highlight-case-sensitive="true" />

            <!-- Kolonlar -->
            <DxColumn data-field="ID" caption="KOD" />
            <DxColumn data-field="AD" caption="AD" />

          </DxDataGrid>
        </div>
        <div class="vx-col w-full p-3">
          <vs-button style="width: 100%;" color="success" @click="popupSecim()">Seç</vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" :class="popupBoyut" :title="popupBaslik" :active.sync="popupDigerOp"
      style="z-index: 9 !important">
      <div class="vx-row" v-for="op in digerOperatorler" :key="op.kod">
        <vx-input-group
          class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="border-radius: 0 !important;">
          <div
            class="flex flex-row w-full items-left justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-1"
            style="margin-left: auto; margin-right: auto ; color: #2C2C2C;">
            {{ op.label }}
          </div>
          <template slot="prepend">
            <div class="prepend-text flex items-end justify-center w-10">
              <a href="#" @click="secimAc(op.label + ' Seçim', 'Uts3OperatorKontrol', op.kod, 'popup-sm')"
                class="flex items-end text-sm" style="padding-bottom: 2.5px;">
                <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
              </a>
            </div>
          </template>
          <vs-input placeholder="" v-model="TBL0[op.kod]" class="w-full" size="small"
            @keyup.enter="() => checkOperatorValid(op.kod)" @blur="() => checkOperatorValid(op.kod)" />

        </vx-input-group>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" :class="popupBoyut" :title="popupBaslik" :active.sync="hataPopup" 
      style="z-index: 9 !important; color:#ea5455  ;">
      <div v-html="hataMesaji" style="white-space: pre-line;"></div>
    </vs-popup>

  
  </div>
</template>

<script>
import notify from 'devextreme/ui/notify';
import DataSource from 'devextreme/data/data_source';
import ArrayStore from 'devextreme/data/array_store';
import {
  DxDataGrid,
  DxCheckBox,
  DxPopup,
  DxScrollView,
  DxButton,
  VueContext,
  GrupPopup,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxSearchPanel,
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
} from "devextreme-vue/data-grid";
export default {
  props: ["comp"],
  components: {
    DxCheckBox,
    DxPopup,
    DxScrollView,
    DxButton,
    DxDataGrid,
    VueContext,
    GrupPopup,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxSearchPanel,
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
  },
  data() {
    return {
          hataPopup: false,
    hataMesaji: "",
      kriterler1: {},
      popupKodAd: false,
      popupBaslik: "",
      popupNerden: "",
      popupBoyut: "popup-xl",
      dataSourceKodAd: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      dataSourceKodAdKey: 0,
      popupDigerOp: false,
      user: null,
      barcodeCode1: "",
      barcodeCode2: "",
      selectedOption1: null,
      selectedOption2: null,
      option1: "option1",
      option2: "option2",
      TBL0: {
        Tezgah: null,
        Vardiya: null,
        Operator: null,
        OperatorYar: null,
        OperatorKes1: null,
        OperatorKes2: null,
        OperatorKes3: null,
        OperatorMon1: null,
        OperatorMon2: null,
        OperatorMon3: null,
      },
      tumOperatorler: [],
      digerOperatorler: [
        { kod: 'OperatorYar', label: 'Yardımcı Operatör' },
        { kod: 'OperatorKes1', label: 'Kesim Operatör 1' },
        { kod: 'OperatorKes2', label: 'Kesim Operatör 2' },
        { kod: 'OperatorKes3', label: 'Kesim Operatör 3' },
        { kod: 'OperatorMon1', label: 'Montaj Operatör 1' },
        { kod: 'OperatorMon2', label: 'Montaj Operatör 2' },
        { kod: 'OperatorMon3', label: 'Montaj Operatör 3' },
      ],

      TBL1: {
        MPSNO_1: "",
        KOD_1: "",
        AD_1: "",
        OPR_KOD_1: "",
        MPS_MIK_1: 0,
        URT_MIK_1: 0,
        VAR_URT_MIK_1: 0,
        BAK_MIK_1: 0,
        HATA_MESAJI_1: "",

        MPSNO_2: "",
        KOD_2: "",
        AD_2: "",
        OPR_KOD_2: "",
        MPS_MIK_2: 0,
        URT_MIK_2: 0,
        VAR_URT_MIK_2: 0,
        BAK_MIK_2: 0,
        HATA_MESAJI_2: "",
      },
      tezgahlar: null,
      vardiyalar: null,
      operatorler: null,
    };
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.getTezgahlar(this.user.erpUserName);
    this.getTumOperatorler();
    //this.getTezgahlar("TERMO3");
  },
  mounted() { },
  methods: {
    async clearTBL0() {
      this.TBL0 = {
        Tezgah: null,
        Vardiya: null,
        Operator: null,
        OperatorYar: null,
        OperatorKes1: null,
        OperatorKes2: null,
        OperatorKes3: null,
        OperatorMon1: null,
        OperatorMon2: null,
        OperatorMon3: null,
      };
    },
    async clearTBL1() {
      this.TBL1 = {
        MPSNO_1: "",
        KOD_1: "",
        AD_1: "",
        OPR_KOD_1: "",
        MPS_MIK_1: 0,
        URT_MIK_1: 0,
        VAR_URT_MIK_1: 0,
        BAK_MIK_1: 0,
        HATA_MESAJI_1: "",

        MPSNO_2: "",
        KOD_2: "",
        AD_2: "",
        OPR_KOD_2: "",
        MPS_MIK_2: 0,
        URT_MIK_2: 0,
        VAR_URT_MIK_2: 0,
        BAK_MIK_2: 0,
        HATA_MESAJI_2: "",
      };
    },

    async TezgahSecimEvent() {
      if (this.TBL0.Tezgah === "" || this.TBL0.Tezgah === null) {
        return;
      }
      const value = this.TBL0.Tezgah;
      this.EkranVerileriniGetir(value);
    },

    async VardiyaSecimEvent() {
      const value = this.TBL0.Vardiya;
    },



    async handleCheckboxClick(selectedValue) {
      if (selectedValue === 'option1') {
        this.selectedOption2 = null;
      } else if (selectedValue === 'option2') {
        this.selectedOption1 = null;
      }
    },
    async EkranVerileriniGetir(tezgah) {

      if (tezgah === "" || tezgah === null) {
        return;
      }
      this.$vs.loading();
      this.clearTBL1();
      this.kriterler1 = {
        metin1: tezgah,
        queryKey: "Uts3CalisanMpsler"
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var result = JSON.parse(response.data.data.dataJson);
        if (result.length > 0) {

          result.forEach(row => {
            const ekranSira = row.EKRANSIRA; // Her satırdaki EKRANSIRA değeri
            const suffix = ekranSira === 1 ? '_1' : '_2'; // EKRANSIRA'ya göre suffix belirle

            // Dinamik olarak alanları atama
            this.TBL1[`MPSNO${suffix}`] = row.MPSNO.trim();
            this.TBL1[`KOD${suffix}`] = row.KOD.trim();
            this.TBL1[`AD${suffix}`] = row.AD.trim();
            this.TBL1[`OPR_KOD${suffix}`] = row.OPR_KOD.trim();
            this.TBL1[`MPS_MIK${suffix}`] = row.MPS_MIK;
            this.TBL1[`URT_MIK${suffix}`] = row.URT_MIK;
            this.TBL1[`VAR_URT_MIK${suffix}`] = row.VAR_URT_MIK;
          });
        } else {
          // Eğer gelen veri boşsa
          this.$vs.loading.close();
          // this.$vs.notify({
          //   title: "Hata",
          //   text: "Veri bulunamadı.",
          //   color: "red",
          //   position: "top-center"
          // });
          //this.TBL0.Tezgah = null;
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center"
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },
    async BarkodCikis(x) {

      var barkod = x == 1 ? this.barcodeCode1 : this.barcodeCode2;
      this.GetIsEmriTek(barkod, x);
      this.barcodeCode1 = "";
      this.barcodeCode2 = "";

    },
    async GetIsEmriTek(barkod, x) {
      if (barkod === "") {
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: barkod,
        queryKey: "Uts3MpsKontrol"
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var result = JSON.parse(response.data.data.dataJson);

        if (result.length > 0) {
          if (result[0].HATA_MESAJI.trim() !== "") {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: result[0].HATA_MESAJI.trim(),
              color: "red",
              position: "top-center"
            });
          } else {
            if (x == 1) {
              this.TBL1.MPSNO_1 = result[0].MPSNO.trim();
              this.TBL1.KOD_1 = result[0].KOD.trim();
              this.TBL1.AD_1 = result[0].AD.trim();
              this.TBL1.OPR_KOD_1 = result[0].OPR_KOD.trim();
              this.TBL1.MPS_MIK_1 = result[0].MPS_MIK;
              this.TBL1.URT_MIK_1 = result[0].URT_MIK;
              this.TBL1.VAR_URT_MIK_1 = result[0].VAR_URT_MIK;
              this.TBL1.HATA_MESAJI_1 = result[0].HATA_MESAJI.trim();
              this.selectedOption1 = true;
              this.selectedOption2 = false;
            } else {
              this.TBL1.MPSNO_2 = result[0].MPSNO.trim();
              this.TBL1.KOD_2 = result[0].KOD.trim();
              this.TBL1.AD_2 = result[0].AD.trim();
              this.TBL1.OPR_KOD_2 = result[0].OPR_KOD.trim();
              this.TBL1.MPS_MIK_2 = result[0].MPS_MIK;
              this.TBL1.URT_MIK_2 = result[0].URT_MIK;
              this.TBL1.VAR_URT_MIK_2 = result[0].VAR_URT_MIK;
              this.TBL1.HATA_MESAJI_2 = result[0].HATA_MESAJI.trim();
              this.selectedOption2 = true;
              this.selectedOption1 = false;
            }
          }
        } else {
          // Eğer gelen veri boşsa
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Veri bulunamadı.",
            color: "red",
            position: "top-center"
          });
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center"
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },

    async btnVardiyaBaslat() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    async btnVardiyaBitir() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },

    async getTumOperatorler()
    {
      if (this.tumOperatorler.length === 0) {
        const kriter = { queryKey: "Uts3OperatorKontrol" };
        const res = await this.$http.post("v1/Dynamic/GetQueryReplaceData", kriter);
        this.tumOperatorler = JSON.parse(res.data.data.dataJson).map(o => o.ID.trim());
      }

     },
    async btnDigerOperatorler() {
      this.popupBaslik = "Diğer Operatör Seçimleri";
      this.popupBoyut = "popup-sm";
      this.popupDigerOp = true;

      this.getTumOperatorler();
    },
    checkOperatorValid(fieldName) {
      const operatorKod = this.TBL0[fieldName];
      if (operatorKod && !this.tumOperatorler.includes(operatorKod.trim())) {
        this.$vs.notify({
          title: "Hatalı Operatör",
          text: `${fieldName} geçerli değil.`,
          color: "warning",
          position: "top-center"
        });
        this.TBL0[fieldName] = null;
      }
    },
    async getTezgahlar(userName) {

      this.kriterler1 = { queryKey: "Uts3TezgahKontrol", metin1: userName };
      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var tezgahlar = JSON.parse(response.data.data.dataJson);
      const defaultTezgah = tezgahlar.find(
        (t) => t.ID.trim() === userName.trim()
      );
      if (defaultTezgah) {
        this.TBL0.Tezgah = defaultTezgah.ID;
        this.EkranVerileriniGetir(this.TBL0.Tezgah);
      }

    },

    async secimAc(baslik, queryKey, nerden, popupboyut) {
      this.$vs.loading(); // 🔄 LOADING BAŞLAT

      this.popupBaslik = baslik;
      this.popupNerden = nerden;
      this.popupBoyut = popupboyut;
      this.popupKodAd = true;

      this.dataSourceKodAd = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.dataSourceKodAdKey += 1;


      this.kriterler1 = { queryKey: queryKey };

      try {
        const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", this.kriterler1);
        const data = JSON.parse(response.data.data.dataJson);

        if (data.length > 0) {
          this.dataSourceKodAd = new DataSource({
            store: new ArrayStore({
              data: data,
              key: "ID",
            }),
          });
        } else {
          this.popupKodAd = false;
          this.$vs.notify({
            title: "Uyarı",
            text: "Veri bulunamadı.",
            color: "warning",
            position: "top-center",
          });
        }
      } catch (error) {
        this.popupKodAd = false;
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center",
        });
        console.error(error);
      } finally {
        this.$vs.loading.close(); // ✅ LOADING DURDUR
      }
    }
    ,

    async popupSecim() {
      const gridInstance = this.$refs.kodAdGrid.instance;
      const selectedRows = gridInstance.getSelectedRowsData();

      if (selectedRows.length > 0) {
        const secilenSatir = selectedRows[0];
        const secilenKod = secilenSatir.ID;

        if (this.popupNerden && this.TBL0.hasOwnProperty(this.popupNerden)) {
          this.TBL0[this.popupNerden] = secilenKod;

          // Eğer metot varsa çalıştır (örn: Tezgah için TezgahSecimEvent)
          const metotAdi = this.popupNerden + 'SecimEvent';
          if (typeof this[metotAdi] === 'function') {
            this[metotAdi]();
          }
        }
        this.popupBaslik = "Diğer Operatör Seçimleri";
        this.popupKodAd = false;
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen bir satır seçiniz.",
          color: "warning",
          position: "top-center"
        });
      }
    },

    async btnMpsBaslatBitir() {
      console.log("ilk");
      if (!this.TBL0.Tezgah) {
        return;
      }

      const kontrolHatasi = await this.OperatorSayisiKontrol();

      if (kontrolHatasi) {
        this.hataMesaji = kontrolHatasi;
        this.popupBaslik = "Operatör Seçim Hatası"
        this.popupBoyut = "popup-sm"
        this.hataPopup = true;
        // this.$vs.dialog({
        //   color: "#EA5455",
        //   title: "Hata",
        //   text: kontrolHatasi,
        //   acceptText: "Kapat",
        //   accept: null
        // });

        return; // Hata varsa işlemi durdur
      }


    },
    async btnUrunEtiketiAl() {

    },
    async OperatorSayisiKontrol() {

      let hata = "";

      // Sabit olan operator doluluğu (tezgah bazlı)
      const anaOpSayisi = [this.TBL0.Operator, this.TBL0.OperatorYar]
        .filter(x => x && x.trim() !== "").length;

      const kesimOpSayisi = [
        this.TBL0.OperatorKes1,
        this.TBL0.OperatorKes3,
        this.TBL0.OperatorKes2,
      ].filter(x => x && x.trim() !== "").length;

      const montajOpSayisi = [
        this.TBL0.OperatorMon1,
        this.TBL0.OperatorMon2,
        this.TBL0.OperatorMon3,
      ].filter(x => x && x.trim() !== "").length;

      console.log("anaOpSayisi : " + anaOpSayisi);
      console.log("kesimOpSayisi : " + kesimOpSayisi);
      console.log("montajOpSayisi : " + montajOpSayisi);

      for (let i = 1; i <= 2; i++) {
        const mpsno = this.TBL1[`MPSNO_${i}`];
        const kod = this.TBL0.Tezgah;

        console.log("mpsno : " + mpsno);
        console.log("kod : " + kod);
        if (!mpsno || !kod) continue;

        this.kriterler1 = {
          metin1: kod,
          metin2: mpsno,
          queryKey: "Uts3GerekliOperatorSayilari"
        };

        try {
          const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", this.kriterler1);
          const result = JSON.parse(response.data.data.dataJson);

          if (result.length > 0) {
            const op = result[0];
            console.log("op : " + op);

            let satirHata = "";

            if (anaOpSayisi !== op.ANA_OPRT_SAYI) {
              satirHata += `Ana Operatör sayısı hatalı. Gerekli: ${op.ANA_OPRT_SAYI}, Seçilen: ${anaOpSayisi}<br>`;
            }

            if (kesimOpSayisi !== op.KESIM_OPRT_SAYI) {
              satirHata += `Kesim Operatör sayısı hatalı. Gerekli: ${op.KESIM_OPRT_SAYI}, Seçilen: ${kesimOpSayisi}<br>`;
            }

            if (montajOpSayisi !== op.MONTAJ_OPRT_SAYI) {
              satirHata += `Montaj Operatör sayısı hatalı. Gerekli: ${op.MONTAJ_OPRT_SAYI}, Seçilen: ${montajOpSayisi}<br>`;
            }

            if (satirHata) {
              hata += `<br><strong>MPSNO: ${mpsno}, KOD: ${kod}</strong><br>` + satirHata + "<br>";
            }
          } else {
            hata += `<br><strong>MPSNO: ${mpsno}, KOD: ${kod}</strong><br>Kontrol için veri bulunamadı.<br>`;
          }

        } catch (error) {
          hata += `<br><strong>MPSNO: ${mpsno}, KOD: ${kod}</strong><br>API çağrısı sırasında bir hata oluştu.<br>`;
        }
      }

      return hata;


    }

  },
};
</script>

<style>
.vx-col {
  margin: 0px;
  padding: 2px;
}

.popup-sm .vs-popup {
  width: 400px !important;
  height: 500px !important;
}

.popup-md .vs-popup {
  width: 700px !important;
  height: 600px !important;
}

.popup-lg .vs-popup {
  width: 900px !important;
  height: 700px !important;
}

.popup-xl .vs-popup {
  width: 1200px !important;
  height: 800px !important;
}


.popup-sm .popup-grid-container {
  height: 380px !important;
  overflow-y: auto !important;
}

.popup-md .popup-grid-container {
  height: 480px !important;
  overflow-y: auto !important;
}

.popup-lg .popup-grid-container {
  height: 580px !important;
  overflow-y: auto !important;
}

.popup-xl .popup-grid-container {
  height: 680px !important;
  overflow-y: auto !important;
}



</style>
