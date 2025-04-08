<template>
  <div>
    <!-- Ana kapsayıcı -->
    <div class="vx-row p-2">
      <div class="vx-col w-full md:w-2/12">
        <label for="">Tezgah</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
          style="border-radius: 0 !important"
        >
          <template slot="prepend">
            <div class="prepend-text flex items-end justify-center w-10">
              <a
                href="#"
                @click="btnTezgahGetir"
                class="flex items-end text-sm"
                style="padding-bottom: 2.5px"
              >
                <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder=""
            v-model="EVRAK.TEZGAH"
            class="w-full"
            size="small"
            @keyup.enter="tezgahCikis()"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full md:w-2/12">
        <label for="">Vardiya</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
          style="border-radius: 0 !important"
        >
          <vs-input
            placeholder=""
            v-model="EVRAK.VARDIYA"
            style="color: red; background-color: white !important"
            disabled
            class="w-full"
            size="small"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full md:w-2/12">
        <label for="">Operatör</label>
        <vx-input-group
          class="mb-base"
          prependClasses="border border-solid border-grey border-r-0"
          style="border-radius: 0 !important"
        >
          <template slot="prepend">
            <div class="prepend-text flex items-end justify-center w-10">
              <a
                href="#"
                @click="btnOperatorGetir"
                class="flex items-end text-sm"
                style="padding-bottom: 2.5px"
              >
                <feather-icon icon="ListIcon" svgClasses="w-7 h-7" />
              </a>
            </div>
          </template>
          <vs-input
            placeholder=""
            v-model="EVRAK.OPERATOR"
            class="w-full"
            size="small"
            @keyup.enter="operatorCikis('OPERATOR')"
          />
        </vx-input-group>
      </div>
      <div class="vx-col w-full md:w-3/12"></div>
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          block
          @click="btnVardiyaBaslat"
          color="#EA5455"
          class="w-full px-1 py-1"
        >
          <div class="items-center justify-center">Vardiya<br />Başlat</div>
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          @click="btnVardiyaBitir"
          color="#EA5455"
          class="w-full px-1 py-1"
        >
          <div class="items-center justify-center">Vardiya<br />Bitir</div>
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          block
          @click="btnDigerOperatorler"
          color="#7367F0"
          class="w-full px-1 py-1"
        >
          <div class="items-center justify-center">Diğer<br />Operatörler</div>
        </vs-button>
      </div>
    </div>

    <!-- Header -->
    <div class="vx-row mt-2" style="background-color: #e2e2e2">
      <div class="vx-col md:w-2/12"></div>
      <div class="vx-col md:w-1/12"></div>
      <div class="vx-col md:w-1/12 items-center justify-center text-center">
        Mps Numarası
      </div>
      <div class="vx-col md:w-4/12 items-center justify-center text-center">
        Ürün Stok Kodu / Adı
      </div>
      <div class="vx-col md:w-1/12 items-center justify-center text-center">
        Vardiya<br />Üretim Miktarı
      </div>

      <div class="vx-col md:w-1/12 items-center justify-center text-center">
        İş Emri<br />
        Miktarı
      </div>
      <div class="vx-col md:w-1/12 items-center justify-center text-center">
        Üretilen<br />
        Miktar
      </div>
      <div class="vx-col md:w-1/12 items-center justify-center text-center">
        Bakiye <br />
        Miktar
      </div>
    </div>
    <!-- MPS 1 -->
    <div
      class="vx-row mt-1"
      :style="{
        'background-color': selectedOption1 ? '#DFDBE5' : '#F8F8F8',
      }"
    >
      <div class="vx-col w-full md:w-2/12">
        <div class="vx-row items-center">
          <div class="vx-col w-full md:w-6/12 text-left">
            <p class="ml-1">MPS 1</p>
          </div>
          <div class="vx-col w-full md:w-6/12 flex justify-end">
            <vs-checkbox
              class="vs-checkbox-lg"
              v-model="selectedOption1"
              label=""
              value="option1"
              color="#7367F0"
              @change="handleCheckboxClick('option1')"
            />
          </div>
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important">
          <vs-input
            placeholder=""
            v-model="mps1Code"
            class="w-full"
            size="small"
            @keyup.enter="mps1CodeCikis()"
          />
        </vx-input-group>
      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            height: 100%;
            display: flex;
            align-items: center;
          "
        >
          {{ MPS1.MPSNO }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            height: 100%;
            display: flex;
            align-items: center;
          "
        >
          {{ MPS1.KOD }} - {{ MPS1.AD }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS1.VAR_URT_MIK }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS1.MPS_MIK }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS1.URT_MIK }}
        </div>
      </div>

      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS1.MPS_MIK - MPS1.URT_MIK }}
        </div>
      </div>
    </div>
    <!-- MPS 2 -->
    <div
      class="vx-row mt-1"
      :style="{ 'background-color': selectedOption2 ? '#DFDBE5' : '#F8F8F8' }"
    >
      <div class="vx-col w-full md:w-2/12">
        <div class="vx-row items-center">
          <div class="vx-col w-full md:w-6/12 text-left">
            <p class="ml-1">MPS 2</p>
          </div>
          <div class="vx-col w-full md:w-6/12 flex justify-end">
            <vs-checkbox
              class="vs-checkbox-lg"
              v-model="selectedOption2"
              label="Seçenek 2"
              value="option2"
              color="#7367F0"
              @change="handleCheckboxClick('option2')"
            />
          </div>
        </div>
      </div>

      <div class="vx-col w-full md:w-1/12">
        <vx-input-group class="w-full" style="border-radius: 0 !important">
          <vs-input
            placeholder=""
            v-model="mps2Code"
            class="w-full"
            size="small"
            @keyup.enter="mps2CodeCikis()"
          />
        </vx-input-group>
      </div>

      <!-- 3. sütun: 1 birim -->
      <div class="vx-col w-full md:w-1/12">
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            height: 100%;
            display: flex;
            align-items: center;
          "
        >
          {{ MPS2.MPSNO }}
        </div>
      </div>

      <!-- 4. sütun: 3 birim -->

      <div class="vx-col w-full md:w-4/12">
        <div
          class="flex flex-row w-full items-center justify-left leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            height: 100%;
            display: flex;
            align-items: center;
          "
        >
          {{ MPS2.KOD }} - {{ MPS2.AD }}
        </div>
      </div>

      <!-- 5. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS2.VAR_URT_MIK }}
        </div>
      </div>

      <!-- 6. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS2.MPS_MIK }}
        </div>
      </div>

      <!-- 7. sütun: 1 birim -->
      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS2.URT_MIK }}
        </div>
      </div>

      <div
        class="vx-col w-full md:w-1/12 flex flex-wrap gap-1 justify-center p-1"
      >
        <div
          class="flex flex-row w-full items-center justify-center leading-tight text-sm sm:text-xs md:text-sm lg:text-base text-center pl-3"
          style="
            margin-left: auto;
            margin-right: auto;
            color: #2c2c2c;
            font-size: 18px !important;
          "
        >
          {{ MPS2.MPS_MIK - MPS2.URT_MIK }}
        </div>
      </div>
    </div>

    <div
      class="vx-row mt-1"
      style="
        height: 150px;
        margin-left: auto;
        margin-right: auto;
        background-color: #e2e2e2;
      "
    ></div>
    <div
      class="vx-row mt-1"
      style="
        height: 50px;
        margin-left: auto;
        margin-right: auto;
        background-color: #e2e2e2;
      "
    ></div>

    <div class="vx-row mt-1" style="background-color: #e2e2e2">
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          @click="btnMpsBaslatBitir"
          color="#675DD8"
          class="w-full px-1 py-1"
          style="height: 75px"
        >
          Mps<br />Başlat / <br />Bitir
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          @click="btnUrunEtiketiAl"
          color="#675DD8"
          class="w-full"
          style="height: 75px"
        >
          Ürün<br />Etiketi<br />Al
        </vs-button>
      </div>
      <div class="vx-col w-full md:w-9/12"></div>
      <div class="vx-col w-full md:w-1/12">
        <vs-button
          @click="ekranTemizle"
          color="danger"
          class="w-full"
          style="height: 75px"
        >
          Temizle
        </vs-button>
      </div>
    </div>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Tezgahlar"
      :active.sync="tezgahPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchTezgah"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            ref="tezgahTable"
            :items="tezgahlar"
            :filter="searchTezgah"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowTezgah"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button color="success" class="w-full" @click="tezgahSecPop()">
            Tezgah Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Operatorler"
      :active.sync="operatorPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchOperator"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            :items="operatorler"
            :filter="searchOperator"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowOperator"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button color="success" class="w-full" @click="operatorSecPop()">
            Operator Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      style="z-index: 50 !important"
      class="holamundo"
      title="Diğer Operatorler"
      :active.sync="digerOperatorSecPopup"
    >
      <div class="vx-row mb-2"></div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-4/12">
          <label for="">Yardımcı Operator</label>
          <vx-input-group
            class="mb-base"
            prependClasses="border border-solid border-grey border-r-0"
            style="border-radius: 0 !important"
          >
            <template slot="prepend">
              <div class="prepend-text" @click="cokluOperatorSec('YRDOPR')">
                <a href="#" class="flex items-center text-sm">
                  <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                </a>
              </div>
            </template>
            <vs-input
              placeholder=""
              v-model="EVRAK.YRDOPR"
              class="w-full"
              @keyup.enter="operatorCikis('YRDOPR')"
            />
          </vx-input-group>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <label for="">Kesim Operator 1</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('KSOP1')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.KSOP1"
                  class="w-full"
                  @keyup.enter="operatorCikis('KSOP1')"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row mt-5">
            <div class="vx-col w-full">
              <label for="">Kesim Operator 2</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('KSOP2')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.KSOP2"
                  class="w-full"
                  @keyup.enter="operatorCikis('KSOP2')"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row mt-5">
            <div class="vx-col w-full">
              <label for="">Kesim Operator 3</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('KSOP3')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.KSOP3"
                  class="w-full"
                  @keyup.enter="operatorCikis('KSOP3')"
                />
              </vx-input-group>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <label for="">Montaj Operator 1</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('MNOP1')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.MNOP1"
                  class="w-full"
                  @keyup.enter="operatorCikis('MNOP1')"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row mt-5">
            <div class="vx-col w-full">
              <label for="">Montaj Operator 2</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('MNOP2')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.MNOP2"
                  class="w-full"
                  @keyup.enter="operatorCikis('MNOP2')"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row mt-5">
            <div class="vx-col w-full">
              <label for="">Montaj Operator 3</label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="cokluOperatorSec('MNOP3')">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="ListIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  placeholder=""
                  v-model="EVRAK.MNOP3"
                  class="w-full"
                  @keyup.enter="operatorCikis('MNOP3')"
                />
              </vx-input-group>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Operatorler"
      :active.sync="digerOperatorlerPopup"
    >
      <div class="vx-row mb-2">
        <div
          class="vx-col w-full"
          style="
            text-align: center;
            height: 50vh;
            display: flex;
            flex-direction: column;
          "
        >
          <b-form-input
            v-model="searchOperator"
            placeholder="Ara: Kod veya Ad"
            class="mb-4"
          ></b-form-input>
          <b-table
            ref="operatorTable"
            :items="operatorler"
            :filter="searchOperator"
            :filter-included-fields="['KOD', 'AD']"
            bordered
            striped
            hover
            head-variant="dark"
            selectable
            select-mode="single"
            @row-selected="onRowCoklu"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(KOD)="data">
              <span class="text-left d-block">{{ data.item.KOD }}</span>
            </template>
            <template #cell(AD)="data">
              <span class="text-left d-block">{{ data.item.AD }}</span>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            @click="digerOperatorHızlıSecim()"
          >
            Operator Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import notify from "devextreme/ui/notify";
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
    notify,
  },
  data() {
    return {
      user: null,
      admin: 0, //1 ise Admin 0 ise Değil
      //
      operatorPopup: false,
      selectedOperator: null,
      searchOperator: "",
      //
      tezgahPopup: false,
      selectedTezgah: null,
      searchTezgah: "",
      //
      digerOperatorSecPopup: false,
      selectedCokluOperator: null,
      selectedCokluRole: "",
      digerOperatorlerPopup: false,
      //
      selectedOption1: false,
      selectedOption2: false,
      tezgahlar: [],
      operatorler: [],
      EVRAK: {
        ALTID: 0,
        DEVAM: "",
        KSOP1: "",
        KSOP2: "",
        KSOP3: "",
        MNOP1: "",
        MNOP2: "",
        MNOP3: "",
        OPERATOR: "",
        VARDIYA: "",
        VRDDEVAM: "",
        VRDID: 0,
        TEZGAH: "",
        YRDOPR: "",
      },
      mps1Code: "",
      Tarih: "",
      MPS1: {
        AD: "",
        ALTID: 0,
        EKRANSIRA: 1,
        KOD: "",
        MPSNO: "",
        MPS_MIK: 0,
        OPR_KOD: "",
        URT_MIK: 0,
        VAR_URT_MIK: 0,
        VRDID: 0,
      },
      mps2Code: "",
      MPS2: {
        AD: "",
        ALTID: 0,
        EKRANSIRA: 2,
        KOD: "",
        MPSNO: "",
        MPS_MIK: 0,
        OPR_KOD: "",
        URT_MIK: 0,
        VAR_URT_MIK: 0,
        VRDID: 0,
      },
    };
  },

  async created() {
    // this.startTimer();
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.EVRAK.TEZGAH = this.user.erpUserName;

    var admKontrol = await this.adminKontrol();

    if (admKontrol.length > 0) {
      this.admin = admKontrol[0].ISADMIN;
    }

    this.tezgahlariGetir();
    this.operatorleriGetir();
    this.EkranVerileriniGetir();
  },
  methods: {
    // Timer
    //
    async startTimer() {
      setInterval(() => {
        if (this.EVRAK.TEZGAH != "" && this.EVRAK.TEZGAH != null) {
          this.EkranVerileriniGetir();
        }
      }, 10000);
    },
    // Aktiviteler
    // Üretim Başla ve Bitir
    async btnMpsBaslatBitir() {
      console.log("Evrak Bilgileri =>", this.EVRAK);
      console.log("MPS1 Bilgileri =>", this.MPS1);
      console.log("MPS2 Bilgileri =>", this.MPS2);
      if (this.MPS1.MPSNO != "" && this.MPS2.MPSNO != "") {
        if (this.selectedOption1 == false && this.selectedOption2 == false) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Lütfen İş Emirlerinden Birini Seçiniz..!",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      } else if (this.MPS1.MPSNO != "" && this.MPS2.MPSNO == "") {
        var ekranDurum = await this.ekranGuncelMi(
          this.EVRAK.TEZGAH,
          this.MPS1.MPSNO,
          "OB"
        );
        if (ekranDurum.length > 0) {
          var durum = ekranDurum[0];
          if (durum.EKRAN_GUNCELMI == 1) {
            this.EVRAK.VARDIYA = durum.VRD;
            this.Tarih = durum.TARIH;
            var planKont = await this.planKontrol(
              this.EVRAK.TEZGAH,
              this.MPS1.MPSNO
            );
            if (planKont.length > 0) {
              var plan = planKont[0];
              if (plan.SONUC == 1) {
                //
                this.$vs.notify({
                  title: "Başarılı..",
                  text: "1. İş Emri Başarılı Şekilde Başlatıldı...",
                  color: "success",
                  position: "top-center",
                });
              } else {
                this.$vs.notify({
                  title: "Hata..",
                  text: plan.ACIKLAMA,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            }
          } else {
            this.$vs.notify({
              title: "Uyarı",
              text: "Ekran Güncel Değil..",
              color: "warning",
              position: "top-center",
            });
            return;
          }
        }
      } else if (this.MPS1.MPSNO == "" && this.MPS2.MPSNO != "") {
        this.$vs.notify({
          title: "Başarılı..",
          text: "2. İş Emri Başarılı Şekilde Başlatıldı...",
          color: "success",
          position: "top-center",
        });
      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen İş Emri Seçimlerini Kontrol Ediniz...!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },

    async btnUrunEtiketiAl() {
      console.log("Evrak Bilgileri =>", this.EVRAK);
      console.log("MPS1 Bilgileri =>", this.MPS1);
      console.log("MPS2 Bilgileri =>", this.MPS2);
    },
    //
    async btnVardiyaBaslat() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },
    async btnVardiyaBitir() {
      console.log("Butona basıldı, btnKaydet metodu çalıştı!");
    },

    // Sorgu Metodları

    // Çoklu Operator Seçme
    async btnDigerOperatorler() {
      this.digerOperatorSecPopup = true;
    },
    async cokluOperatorSec(item) {
      this.selectedCokluRole = item;
      this.selectedCokluOperator = "";
      this.searchOperator = "";
      this.$refs.operatorTable.clearSelected();
      this.digerOperatorlerPopup = true;
    },
    onRowCoklu(items) {
      if (items.length > 0) {
        this.selectedCokluOperator = items[0].KOD;
      } else {
        this.selectedCokluOperator = null;
      }
    },
    async digerOperatorHızlıSecim() {
      if (
        this.selectedCokluOperator == null ||
        this.selectedCokluOperator == ""
      ) {
        this.$vs.notify({
          title: "Hata",
          text: "Operator Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (this.selectedCokluRole == "YRDOPR") {
        this.EVRAK.YRDOPR = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "KSOP1") {
        this.EVRAK.KSOP1 = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "KSOP2") {
        this.EVRAK.KSOP2 = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "KSOP3") {
        this.EVRAK.KSOP3 = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "MNOP1") {
        this.EVRAK.MNOP1 = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "MNOP2") {
        this.EVRAK.MNOP2 = this.selectedCokluOperator;
      } else if (this.selectedCokluRole == "MNOP3") {
        this.EVRAK.MNOP3 = this.selectedCokluOperator;
      }
      this.digerOperatorlerPopup = false;
    },

    //
    // Operator Popup
    async btnOperatorGetir() {
      this.selectedOperator = null;
      this.searchOperator = "";
      this.operatorPopup = true;
    },
    async operatorSecPop() {
      if (this.selectedOperator == "" || this.selectedOperator == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Operator Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        console.log(this.selectedOperator);
        this.operatorPopup = false;
      }
    },
    onRowOperator(items) {
      if (items.length > 0) {
        this.selectedOperator = items[0].KOD;
      } else {
        this.selectedOperator = null;
      }
    },
    // Tezgah popup
    async btnTezgahGetir() {
      this.searchTezgah = "";
      this.selectedTezgah = null;
      this.$refs.tezgahTable.clearSelected();
      this.tezgahPopup = true;
    },
    onRowTezgah(items) {
      if (items.length > 0) {
        this.selectedTezgah = items[0].KOD;
      } else {
        this.selectedTezgah = null;
      }
    },
    async tezgahSecPop() {
      if (this.selectedTezgah == "" || this.selectedTezgah == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        this.EVRAK.TEZGAH = this.selectedTezgah;
        this.tezgahPopup = false;
        this.EkranVerileriniGetir();
      }
    },
    // Cıkıs Eventler
    async mps1CodeCikis() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var evr = await this.mpsKontrol(this.EVRAK.TEZGAH, this.mps1Code);
      if (evr.length > 0) {
        var mps = evr[0];
        if (mps.SONUC == 1) {
          this.MPS1 = {
            AD: mps.AD,
            ALTID: 0,
            EKRANSIRA: 1,
            KOD: mps.KOD,
            MPSNO: mps.MPSNO,
            MPS_MIK: mps.MPS_MIK,
            OPR_KOD: mps.OPR_KOD,
            URT_MIK: mps.URT_MIK,
            VAR_URT_MIK: mps.VAR_URT_MIK,
            VRDID: 0,
          };
          this.mps1Code = "";
        } else {
          this.$vs.notify({
            title: "Hata",
            text: mps.HATA_MESAJI,
            color: "danger",
            position: "top-center",
          });

          this.mps1Code = "";
          return;
        }
      }
      //Uts3MpsKontrol
    },
    async mps2CodeCikis() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var evr = await this.mpsKontrol(this.EVRAK.TEZGAH, this.mps2Code);
      if (evr.length > 0) {
        var mps = evr[0];
        if (mps.SONUC == 1) {
          this.MPS2 = {
            AD: mps.AD,
            ALTID: 0,
            EKRANSIRA: 2,
            KOD: mps.KOD,
            MPSNO: mps.MPSNO,
            MPS_MIK: mps.MPS_MIK,
            OPR_KOD: mps.OPR_KOD,
            URT_MIK: mps.URT_MIK,
            VAR_URT_MIK: mps.VAR_URT_MIK,
            VRDID: 0,
          };
          this.mps2Code = "";
        } else {
          this.$vs.notify({
            title: "Hata",
            text: mps.HATA_MESAJI,
            color: "danger",
            position: "top-center",
          });

          this.mps2Code = "";
          return;
        }
      }
    },
    async operatorCikis(item) {
      if (item == "YRDOPR") {
        var ope = await this.operatorKontrol(this.EVRAK.YRDOPR);
        if (ope.length > 0) {
          this.EVRAK.YRDOPR = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.YRDOPR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP1") {
        var ope = await this.operatorKontrol(this.EVRAK.KSOP1);
        if (ope.length > 0) {
          this.EVRAK.KSOP1 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.KSOP1 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP2") {
        var ope = await this.operatorKontrol(this.EVRAK.KSOP2);
        if (ope.length > 0) {
          this.EVRAK.KSOP2 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.KSOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP3") {
        var ope = await this.operatorKontrol(this.EVRAK.KSOP3);
        if (ope.length > 0) {
          this.EVRAK.KSOP3 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.KSOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP1") {
        var ope = await this.operatorKontrol(this.EVRAK.MNOP1);
        if (ope.length > 0) {
          this.EVRAK.MNOP1 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.MNOP1 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP2") {
        var ope = await this.operatorKontrol(this.EVRAK.MNOP2);
        if (ope.length > 0) {
          this.EVRAK.MNOP2 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.MNOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP3") {
        var ope = await this.operatorKontrol(this.EVRAK.MNOP3);
        if (ope.length > 0) {
          this.EVRAK.MNOP3 = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.MNOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "OPERATOR") {
        var ope = await this.operatorKontrol(this.EVRAK.OPERATOR);
        if (ope.length > 0) {
          this.EVRAK.OPERATOR = ope[0].KOD;
          this.$vs.notify({
            title: "Başarılı",
            text: "Operator Eklendi..",
            color: "success",
            position: "top-center",
          });
        } else {
          this.EVRAK.OPERATOR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      }
    },
    async tezgahCikis() {
      if (this.EVRAK.TEZGAH === "" || this.EVRAK.TEZGAH === null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        this.EkranVerileriniGetir();
      }
    },
    // Evrak Bilgilerini Getir
    async EkranVerileriniGetir() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.EVRAK.TEZGAH,
        queryKey: "Uts3TezgahveSatirBilgileri",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var result = JSON.parse(response.data.data.dataJson);
        console.log(result);
        if (result.length > 0) {
          await this.ekranTemizle();
          var evrk = result[0];
          this.EVRAK = {
            ALTID: evrk.ALTID,
            DEVAM: evrk.DEVAM,
            KSOP1: evrk.KSOP1,
            KSOP2: evrk.KSOP2,
            KSOP3: evrk.KSOP3,
            MNOP1: evrk.MNOP1,
            MNOP2: evrk.MNOP2,
            MNOP3: evrk.MNOP3,
            OPERATOR: evrk.OPERATOR,
            VARDIYA: evrk.VARDIYA,
            VRDDEVAM: evrk.VRDDEVAM,
            VRDID: evrk.VRDID,
            TEZGAH: evrk.TEZGAH,
            YRDOPR: evrk.YRDOPR,
          };

          if (evrk.MPSLER != null) {
            var mps = JSON.parse(evrk.MPSLER);

            if (mps.length > 0) {
              mps.forEach((element) => {
                if (element.EKRANSIRA == 1) {
                  this.MPS1 = {
                    AD: element.AD,
                    ALTID: element.ALTID,
                    EKRANSIRA: element.EKRANSIRA,
                    KOD: element.KOD,
                    MPSNO: element.MPSNO,
                    MPS_MIK: element.MPS_MIK,
                    OPR_KOD: element.OPR_KOD,
                    URT_MIK: element.URT_MIK,
                    VAR_URT_MIK: element.VAR_URT_MIK,
                    VRDID: element.VRDID,
                  };
                } else if (element.EKRANSIRA == 2) {
                  this.MPS2 = {
                    AD: element.AD,
                    ALTID: element.ALTID,
                    EKRANSIRA: element.EKRANSIRA,
                    KOD: element.KOD,
                    MPSNO: element.MPSNO,
                    MPS_MIK: element.MPS_MIK,
                    OPR_KOD: element.OPR_KOD,
                    URT_MIK: element.URT_MIK,
                    VAR_URT_MIK: element.VAR_URT_MIK,
                    VRDID: element.VRDID,
                  };
                }
              });
            }
          }
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: "API çağrısı sırasında bir hata oluştu.",
          color: "red",
          position: "top-center",
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },
    async operatorleriGetir() {
      this.kriterler1 = {
        queryKey: "Uts3OperatorList",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.operatorler = JSON.parse(response.data.data.dataJson);
    },
    async tezgahlariGetir() {
      this.kriterler1 = {
        queryKey: "Uts3TezgahKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.tezgahlar = JSON.parse(response.data.data.dataJson);
    },
    async operatorKontrol(personelCode) {
      if (personelCode == "") {
        return;
      }
      this.kriterler1 = {
        metin1: personelCode.toUpperCase(),
        queryKey: "Uts3OperatorKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async mpsKontrol(tezgah, mps) {
      if (mps == "" || tezgah == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah.toUpperCase(),
        metin2: mps.toUpperCase(),
        queryKey: "Uts3MpsKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async planKontrol(tezgah, mps) {
      if (mps == "" || tezgah == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah.toUpperCase(),
        metin2: mps.toUpperCase(),
        queryKey: "Uts3PlandamiKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async adminKontrol() {
      this.kriterler1 = {
        queryKey: "Uts3AdminKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async ekranGuncelMi(tezgah, mps, rowType) {
      if (mps == "" || tezgah == "" || rowType == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah,
        metin2: mps,
        metin3: rowType,
        queryKey: "Uts3EkranGuncelmiKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    // Teknik Metodlar
    async ekranTemizle() {
      this.isActive = false;
      this.selectedTezgah = null;
      this.selectedOperator = null;
      this.mps1Code = "";
      this.mps2Code = "";
      this.Tarih = "";
      this.EVRAK = {
        ALTID: 0,
        DEVAM: "",
        KSOP1: "",
        KSOP2: "",
        KSOP3: "",
        MNOP1: "",
        MNOP2: "",
        MNOP3: "",
        OPERATOR: "",
        VARDIYA: "",
        VRDDEVAM: "",
        VRDID: 0,
        TEZGAH: "",
        YRDOPR: "",
      };
      this.EVRAK.TEZGAH = this.user.erpUserName; // Tezgah kişinin ERP user
      this.MPS1 = {
        AD: "",
        ALTID: 0,
        EKRANSIRA: 1,
        KOD: "",
        MPSNO: "",
        MPS_MIK: 0,
        OPR_KOD: "",
        URT_MIK: 0,
        VAR_URT_MIK: 0,
        VRDID: 0,
      };
      this.MPS2 = {
        AD: "",
        ALTID: 0,
        EKRANSIRA: 2,
        KOD: "",
        MPSNO: "",
        MPS_MIK: 0,
        OPR_KOD: "",
        URT_MIK: 0,
        VAR_URT_MIK: 0,
        VRDID: 0,
      };
    },

    async handleCheckboxClick(selectedValue) {
      if (selectedValue === "option1") {
        this.selectedOption2 = false;
      } else if (selectedValue === "option2") {
        this.selectedOption1 = false;
      }
    },
  },
};
</script>

<style></style>
