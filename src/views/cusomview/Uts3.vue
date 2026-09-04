<template>
  <div
    class="vx-row"
    :style="`margin:0px;border-radius: 10px;
    border: 10px solid ${getBorderColor(EVRAK.VRDDEVAM)};`"
  >
    <div class="vx-col w-full p-3">
      <b-tabs v-model="activeTabIndex">
        <b-tab title="Evrak" active>
          <!-- Ana kapsayıcı -->
          <div class="vx-row mt-3">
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
                  :disabled="tezgahChange == 0"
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
            <div class="vx-col w-full md:w-3/12">
              <label for="">
                Operatör - (<b style="color: red">{{ TEXT.OPERATOR }}</b> )
              </label>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
                style="border-radius: 0 !important"
              >
                <template slot="prepend">
                  <div class="prepend-text flex items-end justify-center w-10">
                    <a
                      href="#"
                      @click="cokluOperatorSec('OPERATOR')"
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
            <div class="vx-col w-full md:w-1/12"></div>
            <div class="vx-col w-full md:w-1/12">
              <vs-button
                block
                @click="btnVardiyaBaslat"
                color="success"
                class="w-full px-1 py-1"
              >
                <div class="items-center justify-center">
                  Vardiya<br />Başlat
                </div>
              </vs-button>
            </div>
            <div class="vx-col w-full md:w-1/12">
              <vs-button
                @click="btnVardiyaBitir"
                color="danger"
                class="w-full px-1 py-1"
              >
                <div class="items-center justify-center">
                  Vardiya<br />Bitir
                </div>
              </vs-button>
            </div>
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="OperatorlerAc"
                color="#7367F0"
                class="w-full px-1 py-1"
              >
                <div class="items-center justify-center">
                  Diğer<br />Operatörler
                </div>
              </vs-button>
            </div>
          </div>
          <!-- Header -->
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <b-card style="background-color: #e2e2e2">
                <div class="vx-row">
                  <div class="vx-col lg:w-4/12"></div>
                  <div
                    class="vx-col lg:w-1/12 items-center justify-center text-center"
                  >
                    <h6>Mps Numarası</h6>
                  </div>
                  <div
                    class="vx-col lg:w-3/12 items-center justify-center text-center"
                  >
                    <h6>Ürün Stok Kodu / Adı</h6>
                  </div>
                  <div
                    class="vx-col lg:w-1/12 items-center justify-center text-center"
                  >
                    <h6>Vardiya<br />Üretim Miktarı</h6>
                  </div>

                  <div
                    class="vx-col lg:w-1/12 items-center justify-center text-center"
                  >
                    <h6>
                      İş Emri<br />
                      Miktarı
                    </h6>
                  </div>
                  <div
                    class="vx-col lg:w-1/12 items-center justify-center text-center"
                  >
                    <h6>
                      Üretilen<br />
                      Miktar
                    </h6>
                  </div>
                  <div
                    class="vx-col lg:w-1/12 items-center justify-center text-center"
                  >
                    <h6>
                      Bakiye <br />
                      Miktar
                    </h6>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <!-- MPS 1 -->
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <b-card
                :style="{
                  'background-color': selectedOption1 ? '#DFDBE5' : '#F8F8F8',
                }"
              >
                <div class="vx-row">
                  <div class="vx-col w-full md:w-2/12">
                    <div class="vx-row items-center">
                      <div class="vx-col w-full md:w-6/12 text-left">
                        <p class="ml-1">MPS 1</p>
                      </div>
                      <div class="vx-col w-full md:w-6/12 flex justify-center">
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

                  <div class="vx-col w-full md:w-2/12">
                    <vx-input-group
                      class="w-full"
                      prependClasses="border border-solid border-grey border-r-0"
                      style="border-radius: 0 !important"
                    >
                      <template slot="prepend">
                        <div
                          class="prepend-text flex items-end justify-center w-10"
                        >
                          <a
                            href="#"
                            @click="mpsleriGetir('mps1')"
                            class="flex items-end text-sm"
                            style="padding-bottom: 2.5px"
                          >
                            <feather-icon
                              icon="ListIcon"
                              svgClasses="w-7 h-7"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        :disabled="mps1Read"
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

                  <div class="vx-col w-full md:w-3/12">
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
              </b-card>
            </div>
          </div>
          <!-- MPS 2 -->
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <b-card
                :style="{
                  'background-color': selectedOption2 ? '#DFDBE5' : '#F8F8F8',
                }"
              >
                <div class="vx-row">
                  <div class="vx-col w-full md:w-2/12">
                    <div class="vx-row items-center">
                      <div class="vx-col w-full md:w-6/12 text-left">
                        <p class="ml-0">MPS 2</p>
                      </div>
                      <div class="vx-col w-full md:w-6/12 flex justify-center">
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

                  <div class="vx-col w-full md:w-2/12">
                    <vx-input-group
                      class="w-full"
                      prependClasses="border border-solid border-grey border-r-0"
                      style="border-radius: 0 !important"
                    >
                      <template slot="prepend">
                        <div
                          class="prepend-text flex items-end justify-center w-10"
                        >
                          <a
                            href="#"
                            @click="mpsleriGetir('mps2')"
                            class="flex items-end text-sm"
                            style="padding-bottom: 2.5px"
                          >
                            <feather-icon
                              icon="ListIcon"
                              svgClasses="w-7 h-7"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        :disabled="mps2Read"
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

                  <div class="vx-col w-full md:w-3/12">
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
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <b-card style="height: 150px; background-color: #e2e2e2">
                <div class="vx-row mt-1">
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row mt-1" v-if="femModel.sonuc == 1">
                      <div class="vx-col w-full">
                        <h1 style="color: red; font-size: 4cap">
                          {{ femModel.bekSayac }}
                        </h1>
                      </div>
                    </div>
                    <div class="vx-row mt-1" v-if="femModel.sonuc == 1">
                      <div class="vx-col w-full">
                        <h1 style="color: red; font-size: 4cap">
                          {{ femModel.urtSayac }}
                        </h1>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <div class="vx-row mt-1">
                      <div class="vx-col w-full"></div>
                    </div>
                  </div>

                  <div
                    class="vx-col w-full lg:w-3/12"
                    style="
                      border-left: 2px solid black;
                      max-height: 130px;
                      overflow-y: auto;
                    "
                  >
                    <div
                      class="vx-row mt-1"
                      v-for="(makine, index) in kesimMakineList"
                      :key="index"
                    >
                      <div class="vx-col w-full">
                        <h5>{{ makine.TZG }} - {{ makine.KOD }}</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-1">
            <div class="vx-col w-full">
              <b-card
                style="min-height: 50px !important; background-color: #e2e2e2"
              >
                <div class="vx-row mt-3" v-if="redUretim">
                  <div class="vx-col w-full">
                    <h5 style="color: red">
                      {{ redUretim.ACIKLAMA }}
                    </h5>
                  </div>
                </div>
                <div
                  class="vx-row"
                  v-for="(plaka, index) in utsPlakalar.slice(0, 2)"
                  :key="index"
                >
                  <div class="vx-col w-full">
                    <h5>{{ plaka.KOD }} - {{ plaka.AD }} - {{ plaka.MIK }}</h5>
                  </div>
                </div>
              </b-card>
            </div>
          </div>
          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                @click="btnMpsBaslatBitir"
                color="danger"
                class="w-full flex items-center justify-center text-center"
                style="height: 75px"
              >
                Mps<br />Başlat/Bitir
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                @click="btnUrunEtiketiAl"
                color="#675DD8"
                class="w-full flex items-center justify-center text-center"
                style="height: 75px"
              >
                Ürün<br />Etiket Al
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="getJobList()"
                color="dark"
                style="height: 75px"
              >
                İş <br />Listesi
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="getMalTransfer()"
                color="dark"
                style="height: 75px"
                >Malzeme <br />Transfer
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="etiketIslemleriGit()"
                color="dark"
                style="height: 75px"
                >Etiket <br />İşlemleri
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="cagriAndon()"
                color="warning"
                style="height: 75px"
                >Çağrı <br />
                Andon
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="maestroGit()"
                color="warning"
                style="height: 75px"
                >Maestro
              </vs-button>
            </div>

            <div class="vx-col w-full lg:w-3/12"></div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="() => (butonlarPopup = true)"
                color="dark"
                style="height: 75px"
                >Diğer
              </vs-button>
            </div>
            <div class="vx-col w-full lg:w-1/12">
              <vs-button
                class="w-full flex items-center justify-center text-center"
                @click="ekranTemizle"
                color="danger"
                style="height: 75px"
              >
                Temizle
              </vs-button>
            </div>
          </div>
        </b-tab>
        <b-tab title="İş Listesi" title-link-class="disabled-tab">
          <div class="vx-row mt-3" v-if="selectTezgah">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="selectTezgah">
            <div class="vx-col w-full">
              <isListesi :evrak="selectTezgah" class="mt-2" />
            </div>
          </div>
        </b-tab>
        <b-tab title="Malzeme Transfer" title-link-class="disabled-tab">
          <div class="vx-row mt-3" v-if="malEvrak">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="malEvrak">
            <div class="vx-col w-full">
              <malTransfer
                :evrak="malEvrak"
                :mps1="malMps1"
                :mps2="malMps2"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab title="Man.Etk 1" title-link-class="disabled-tab">
          <div class="vx-row mt-3" v-if="formEvrak">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="formEvrak">
            <div class="vx-col w-full">
              <manuelEtiket
                :evrak="formEvrak"
                :mps1="formMps1"
                :mps2="formMps2"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab title="Man.Etk 2" title-link-class="disabled-tab">
          <div class="vx-row mt-3">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="malEvrak">
            <div class="vx-col w-full">
              <manuelEtiket2
                :evrak="malEvrak"
                :mps1="malMps1"
                :mps2="malMps2"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab title="Etk İşlm" title-link-class="disabled-tab">
          <div class="vx-row mt-3">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="etiketIslemleriEvrak">
            <div class="vx-col w-full">
              <etiketislem
                :evrak="etiketIslemleriEvrak"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab title="Man.Etk 3" title-link-class="disabled-tab">
          <div class="vx-row mt-3">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="manEvrak">
            <div class="vx-col w-full">
              <manuelEtiket3
                :evrak="manEvrak"
                :mps1="manMps1"
                :mps2="manMps2"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab title="Polivalans" title-link-class="disabled-tab">
          <div class="vx-row mt-3" v-if="polivalansEvrak">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="polivalansEvrak">
            <div class="vx-col w-full">
              <polivalans
                :evrak="polivalansEvrak"
                :mps1="polivalansMps1"
                :mps2="polivalansMps2"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
        <b-tab
          title="Enjeksiyon Hammadde Düzelt"
          title-link-class="disabled-tab"
        >
          <div class="vx-row mt-3" v-if="enjeksiyonHammaddeDuzeltEvrak">
            <div class="vx-col w-full md:w-2/12">
              <vs-button
                block
                @click="backButton()"
                color="dark"
                class="w-full"
                size="small"
                icon-pack="feather"
                icon="icon-arrow-left"
              >
                Geri
              </vs-button>
            </div>
          </div>
          <div class="vx-row mt-3" v-if="enjeksiyonHammaddeDuzeltEvrak">
            <div class="vx-col w-full">
              <enjeksiyonHammaddeDuzelt
                :evrak="enjeksiyonHammaddeDuzeltEvrak"
                :mps="getEnjeksiyonMps()"
                class="mt-2"
                @some-event="backButton"
              />
            </div>
          </div>
        </b-tab>
      </b-tabs>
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
      :active.sync="OperatorSecPopup"
    >
      <div class="vx-row mb-2"></div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-4/12">
          <label for=""
            >Yardımcı Operator - (<b style="color: red">{{ TEXT.YRDOPR }}</b>
            )</label
          >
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
              <label for="">
                Kesim Operator 1 - (<b style="color: red">{{ TEXT.KSOP1 }}</b> )
              </label>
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
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <label for="">
                Kesim Operator 2 - (<b style="color: red">{{ TEXT.KSOP2 }}</b> )
              </label>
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
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <label for="">
                Kesim Operator 3 - (<b style="color: red">{{ TEXT.KSOP3 }}</b> )
              </label>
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
              <label for="">
                Montaj Operator 1 - (<b style="color: red">{{ TEXT.MNOP1 }}</b>
                )
              </label>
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
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <label for="">
                Montaj Operator 2 - (<b style="color: red">{{ TEXT.MNOP2 }}</b>
                )
              </label>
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
          <div class="vx-row mt-3">
            <div class="vx-col w-full">
              <label for="">
                Montaj Operator 3 - (<b style="color: red">{{ TEXT.MNOP3 }}</b>
                )
              </label>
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

      <div class="vx-row mb-5">
        <div class="vx-col w-full lg:w-6/12">
          <label for="">SUPERUSER KULLANIM SEBEBI</label>
          <vs-textarea
            class="vs-textarea"
            v-model="superUserDesc"
          ></vs-textarea>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-2/12 mt-6">
          <vs-button
            @click="closeModal"
            color="#675DD8"
            class="w-full mt-3"
            style="height: 75px"
          >
            Tamam
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="holamundo"
      title="Operatorler"
      :active.sync="OperatorlerPopup"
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
            @click="operatorSec(selectedCokluRole)"
          >
            Operator Seç
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="KIRMA ÇUVAL/BIDON/HOLLANDALI"
      :active.sync="kirmaPopup"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <label for="">KOD</label>

          <vs-select
            class="w-full"
            autocomplete
            v-model="kirmaModel.KRKOD"
            :options="kirmaKods"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.KOD"
              v-for="(item, index) in kirmaKods"
            />
          </vs-select>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mb-3">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <label for="">KIRMA</label>
          <vs-input v-model="kirmaModel.UNITE" class="w-full" />
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-3 mb-5">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-checkbox v-model="kirmaModel.SECIM">
            DİLME/YAN YOLLUK BİLDİRİMİ
          </vs-checkbox>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12 mt-5">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="kirmaSend()"
            color="dark"
            style="height: 75px"
            >TAMAM
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Diğer Butonlar"
      :active.sync="butonlarPopup"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="kırmaUniteSec()"
            color="dark"
            style="height: 75px"
            >KIRMA ÜNİTE SEÇİMİ
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="extRenkDegisim()"
            color="dark"
            style="height: 75px"
            >EXT RENK DEĞİŞİMİ
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="altMalzemeKontrol()"
            color="dark"
            style="height: 75px"
            >ALT MALZEME KONTROL
          </vs-button>
        </div>

        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="makineParametreleriGetir()"
            color="dark"
            style="height: 75px"
            >MAKİNE PARAMETRELERİ ve TALİMATLARI
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="plakaListesiGetir()"
            color="dark"
            style="height: 75px"
            >PLAKA LİSTESİ
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="operasyonDurdur()"
            color="danger"
            style="height: 75px"
            >KİTLİ TEZGAHTAKİ İŞİ DURDUR
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12 mt-3">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="polivalansAc()"
            color="dark"
            style="height: 75px"
            >POLİVALANS TABLOSU
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12 mt-3">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="enjeksiyonHammaddeDuzeltAc()"
            color="dark"
            style="height: 75px"
            >ENJEKSİYON HAMMADDE DÜZELT
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Renk Değişim"
      :active.sync="renkDegisimPopup"
    >
      <div class="vx-row mb-2">
        <div class="vx-col w-full lg:w-6/12">
          <label for="">EXT Renk Değişim İş Emri No</label>
          <vs-input v-model="renkKodu" class="w-full" />
        </div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-2/12 mt-5">
          <vs-button
            class="w-full flex items-center justify-center text-center"
            @click="renkDegisimSend()"
            color="success"
            >GÖNDER
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      title="Alt Malzeme Listesi"
      :active.sync="altMalzemePopup"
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
          <b-table
            :items="altMalzemeList"
            bordered
            striped
            hover
            head-variant="dark"
            sticky-header="45vh"
          >
            <template #cell(DEPOMIK)="data">
              <span class="text-right d-block">
                {{ formatCurrency(data.item.DEPOMIK) }}
              </span>
            </template>
          </b-table>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      fullscreen
      title="Makine Parametreleri Listesi"
      :active.sync="makineParametreleriPopup"
    >
      <div class="vx-row mt-2">
        <div class="vx-col w-full">
          <div class="vx-row">
            <div
              v-for="(prod, index) in makineParametreleriList"
              :key="index"
              class="vx-col w-full lg:w-4/12"
            >
              <vs-button
                color="dark"
                class="w-full flex items-center justify-center text-center mb-4"
                style="height: 170px"
                size="large"
                @click="openMakineParametre(prod)"
              >
                {{ prod.DESCRIPTION_1 }}
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      style="z-index: 60 !important; background-color: #2c2c2c"
      class="fullscreen"
      title="İş Emirleri"
      :active.sync="mpsNoPopup"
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
          <b-table
            ref="mpsNoListRef"
            :items="mpsNoList"
            :fields="mpsNoFields"
            bordered
            striped
            hover
            head-variant="dark"
            :selected-variant="'primary'"
            sticky-header="40vh"
          >
            <template #cell(TezgahKodu)="data">
              <span class="text-left d-block">{{ data.item.TezgahKodu }}</span>
            </template>
            <template #cell(Mpsno)="data">
              <span class="text-left d-block">{{ data.item.Mpsno }}</span>
            </template>
            <template #cell(BsDate)="data">
              <span class="text-left d-block">
                {{ new Date(data.item.BsDate).toLocaleString("tr-TR") }}
              </span>
            </template>

            <template #cell(BtDate)="data">
              <span class="text-left d-block">
                {{ new Date(data.item.BtDate).toLocaleString("tr-TR") }}
              </span>
            </template>
            <template #cell(actions)="data">
              <vs-button @click="mpsNoSecButton(data.item)" size="small"
                >Seç
              </vs-button>
            </template>
          </b-table>
        </div>
      </div>

      <div class="vx-row mt-5">
        <div class="vx-col w-full lg:w-3/12"></div>

        <div class="vx-col w-full lg:w-6/12"></div>
        <div class="vx-col w-full lg:w-3/12"></div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="HATA"
      :active="tekHataModalActive"
      button-close-hidden
    >
      <div
        class="bg-danger text-white text-center font-weight-bold"
        style="padding: 20px"
        @click.stop
      >
        <p class="h4 mb-4" v-if="hata">{{ hata.Hata }}</p>
        <vs-button
          color="success"
          size="xl"
          class="mt-4"
          @click="handleHataOnayla"
        >
          TAMAM
        </vs-button>
      </div>
    </vs-popup>

    <!-- Otonom Kontrol Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Otonom Kontrol"
      :active="otonomPopup"
      button-close-hidden
    >
      <otonomKontrol
        v-if="otonomPopup"
        :makine="EVRAK"
        :mps="getOtonomMps()"
        :degerler="otonomDegerler"
        @some-event="closeOtonomPopup"
      />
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
import isListesi from "./UTS3Component/isListesi.vue";
import malTransfer from "./UTS3Component/malTransfer.vue";
import manuelEtiket from "./UTS3Component/manuelEtiket.vue";
import manuelEtiket2 from "./UTS3Component/manuelEtiket2.vue";
import manuelEtiket3 from "./UTS3Component/manuelEtiket3.vue";
import etiketislem from "./UTS3Component/etiketislemleri.vue";
import otonomKontrol from "./UTS3Component/otonomKontrol.vue";
import polivalans from "./UTS3Component/polivalans.vue";
import enjeksiyonHammaddeDuzelt from "./UTS3Component/enjeksiyonHammaddeDuzelt.vue";
export default {
  props: ["comp"],
  components: {
    etiketislem, //Etiket İşlemleri
    manuelEtiket3, // Manuel Etiket 3 Sayfası
    manuelEtiket2, // Manuel Etiket 2 Sayfası
    manuelEtiket, // Manuel Etiket Sayfası
    malTransfer, // Malzeme transfer
    isListesi, // İş Listesi sayfası
    otonomKontrol, // Otonom Kontrol Sayfası
    polivalans, // Polivalans Sayfası
    enjeksiyonHammaddeDuzelt, // Enjeksiyon Hammadde Düzelt Sayfası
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
      urtAdmin: 0, //1 ise URT Admin 0 ise Değil
      superUserDesc: "",
      lastInteractionTime: Date.now(),
      timerId: null,
      //
      butonlarPopup: false,
      // Tab ekranları
      activeTabIndex: 0,
      selectTezgah: null,
      malEvrak: null,
      malMps1: null,
      malMps2: null,

      manEvrak: null,
      manMps1: null,
      manMps2: null,
      //
      formEvrak: null,
      formMps1: null,
      formMps2: null,
      //
      polivalansEvrak: null,
      polivalansMps1: null,
      polivalansMps2: null,
      //
      enjeksiyonHammaddeDuzeltEvrak: null,
      //
      tezgahPopup: false,
      selectedTezgah: null,
      searchTezgah: "",
      //
      OperatorSecPopup: false,
      searchOperator: "",
      selectedCokluOperator: null,
      selectedCokluRole: "",
      OperatorlerPopup: false,
      //
      mpsNoList: [],
      mpsNoFields: [
        { key: "Firma", label: "Firma" },
        { key: "TezgahKodu", label: "Tezgah Kodu" },
        { key: "SiraNo", label: "Sıra No" },
        { key: "Mpsno", label: "MPS No" },
        { key: "Kod", label: "Kod" },
        { key: "Miktar", label: "Miktar" },
        { key: "Crc", label: "CRC" },
        { key: "BsDate", label: "Başlangıç Tarihi" },
        { key: "BtDate", label: "Bitiş Tarihi" },
        { key: "Lokma", label: "Lokma" },
        { key: "Plaka", label: "Plaka" },
        { key: "actions", label: "İşlem" },
      ],
      mpsNoPopup: false,
      selectMpsKriter: "",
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
      TEXT: {
        KSOP1: "",
        KSOP2: "",
        KSOP3: "",
        MNOP1: "",
        MNOP2: "",
        MNOP3: "",
        OPERATOR: "",
        YRDOPR: "",
      },
      mps1Code: "",
      mps1Read: false,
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
      mps2Read: false,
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

      redUretim: null,
      utsPlakalar: [],
      kesimMakineList: [],

      // TAB 5
      etiketIslemleriEvrak: null,
      // Diger Methodlar
      kirmaPopup: false,
      kirmaKods: [],
      kirmaModel: {
        KRKOD: "",
        UNITE: "",
        SECIM: false,
      },
      renkDegisimPopup: false,
      renkKodu: "",

      altMalzemePopup: false,
      altMalzemeList: [],

      makineParametreleriList: [],
      makineParametreleriPopup: false,
      hata: null,
      tekHataModalActive: false,
      // fem alanı
      femModel: {
        sonuc: 0,
        bekSayac: "",
        urtSayac: "",
      },

      // Tezgah değişme yetkisi
      tezgahChange: 0,
      // otonom kontrol
      otonomPopup: false,
      otonomDegerler: "",
      otonomMetin: "",
    };
  },
  async created() {
    this.user = JSON.parse(localStorage.getItem("UserData"));
    this.EVRAK.TEZGAH = this.user.erpUserName;
    var admKontrol = await this.adminKontrol();
    if (admKontrol.length > 0) {
      this.admin = admKontrol[0].ISADMIN;
      this.urtAdmin = admKontrol[0].URTADMIN;
    }
    console.log(this.admin);
    //this.admin = 1;
    this.tezgahlariGetir();
    this.operatorleriGetir();
    await this.EkranVerileriniGetir();
    this.hatalariGetir();
    this.femBilgisiGetir();
    this.tezgahDegistirYetki();
  },
  beforeDestroy() {
    // Zamanlayıcıyı iptal et

    if (this.timerId) {
      clearTimeout(this.timerId); //  timer iptali
      this.timerId = null; //  sıfırla
    }

    // Listener'ları temizle
    window.removeEventListener("mousemove", this.updateInteractionTime);
    window.removeEventListener("keydown", this.updateInteractionTime);
    window.removeEventListener("mousedown", this.updateInteractionTime);
  },
  mounted() {
    // Herhangi bir kullanıcı etkileşiminde zamanı güncelle
    window.addEventListener("mousemove", this.updateInteractionTime);
    window.addEventListener("keydown", this.updateInteractionTime);
    window.addEventListener("mousedown", this.updateInteractionTime);

    this.lastInteractionTime = Date.now();
    this.startTimer();
  },
  methods: {
    async otonomKontrolMethod() {
      if (this.otonomPopup) {
        return;
      }
      if (this.EVRAK.TEZGAH != "" && this.EVRAK.TEZGAH != null) {
        if (this.EVRAK.VRDDEVAM != "1") {
          return;
        }
        if (this.MPS1.MPSNO != "" && this.MPS1.MPSNO != null) {
          this.kriterler1 = {
            metin1: this.EVRAK.TEZGAH,
            metin2: this.MPS1.MPSNO,
            metin3: this.EVRAK.VARDIYA,
            queryKey: "Uts3OtonomBakimKontrol",
          };
        } else if (this.MPS2.MPSNO != "" && this.MPS2.MPSNO != null) {
          this.kriterler1 = {
            metin1: this.EVRAK.TEZGAH,
            metin2: this.MPS2.MPSNO,
            metin3: this.EVRAK.VARDIYA,
            queryKey: "Uts3OtonomBakimKontrol",
          };
        } else {
          return;
        }
      } else {
        return;
      }

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            if (satirlar[0].otonomBakimKnt == 0) {
              this.otonomDegerler = satirlar[0].degerler;
              this.otonomMetin = satirlar[0].mtn;
              this.otonomPopup = true;
            } else {
              this.otonomDegerler = "";
              this.otonomMetin = "";
              this.otonomPopup = false;
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    getOtonomMps() {
      // Sorguda kullanılan MPS'i döndür (MPS1.KOD varsa MPS1, yoksa MPS2)
      if (this.MPS1.KOD != "" && this.MPS1.KOD != null) {
        return this.MPS1;
      } else if (this.MPS2.KOD != "" && this.MPS2.KOD != null) {
        return this.MPS2;
      }
      return null;
    },
    closeOtonomPopup() {
      // Otonom kontrol tamamlandığında popup'ı kapat
      this.otonomPopup = false;
    },

    //
    async operasyonDurdur() {
      if (this.admin == 1) {
        this.$vs.dialog({
          title: "Uyarı",
          text: "Bu işlemi yapmaya yetkiniz yoktur. Vardiya amirinden destek isteyiniz..",
          color: "danger",
          acceptText: "Tamam",
        });
        return;
      }
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Lütfen Tezgah Seçiniz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `KİLİTLENMİŞ TEZGAHTAKİ İŞİ DURDUR`,
        text:
          "Bu işlemi yaparsanız; " +
          this.EVRAK.TEZGAH +
          " kodlu tezgahtaki operasyon zorla kapatılacak ,operasyonu tekrar başlatığınızda lot numarası değişecektir.İşlemi Onaylıyor musunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.EVRAK.TEZGAH,
            queryKey: "Uts3TzgDurmayaZorla",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then(async (response) => {
              this.$vs.loading.close();
              this.butonlarPopup = false;
              this.EkranVerileriniGetir();
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı..!",
                color: "success",
                position: "top-center",
              });
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async tezgahDegistirYetki() {
      this.kriterler1 = {
        queryKey: "Uts3EkranSabitleme",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.tezgahChange = satirlar[0].SONUC;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    // Timer
    //
    updateInteractionTime() {
      this.lastInteractionTime = Date.now();
    },
    async startTimer() {
      const runTask = async () => {
        const now = Date.now();
        const secondsSinceLastInteraction =
          (now - this.lastInteractionTime) / 1000;

        if (secondsSinceLastInteraction >= 25) {
          if (this.EVRAK.TEZGAH != "" && this.EVRAK.TEZGAH != null) {
            if (this.activeTabIndex == 0) {
              if (!this.otonomPopup) {
                this.EkranVerileriniGetir();
                this.hatalariGetir();
                this.femBilgisiGetir();
              }
            }
          }
        }

        // tekrar başlat
        this.timerId = setTimeout(runTask, 25000);
        console.log("Timer Çalıştı..=> ", secondsSinceLastInteraction);
      };

      // ⛔️ runTask() hemen çağrılmaz, timeout'a ver
      this.timerId = setTimeout(runTask, 25000);
    },
    async hatalariGetir() {
      // Varsa önceki modalı kapat
      if (this.aktifModal && typeof this.aktifModal.hide === "function") {
        this.aktifModal.hide();
        this.aktifModal = null;
      }
      this.kriterler1 = {
        metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
        queryKey: "Uts3HataBildirimi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();

          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.tekHataModalActive = false; // önce varsa kapat

            this.hata = satirlar[0];
            this.$nextTick(() => {
              this.tekHataModalActive = true;
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    handleHataOnayla() {
      this.tekHataModalActive = false;
      this.kriterler1 = {
        metin1: this.hata.Id.toString(),
        queryKey: "Uts3HataBildirimiUpdate",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .catch((error) => {
          this.$bvToast.toast(error.response.data, {
            title: "Hata",
            variant: "danger",
            solid: true,
            toaster: "b-toaster-top-center",
          });
        });
    },

    formatCurrency(value) {
      const formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return formatter.format(value);
    },
    // Aktiviteler
    async mpsNoSecButton(item) {
      this.$vs.loading();
      if (this.selectMpsKriter == "mps1") {
        this.mps1Code = item.Mpsno;
        this.mpsNoPopup = false;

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
            this.$vs.loading.close();
          } else {
            this.$vs.notify({
              title: "Hata",
              text: mps.HATA_MESAJI,
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
            this.mps1Code = "";
            return;
          }
        } else {
          this.$vs.loading.close();
        }
      }
      if (this.selectMpsKriter == "mps2") {
        this.mps2Code = item.Mpsno;
        this.mpsNoPopup = false;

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
            this.$vs.loading.close();
            this.mps2Code = "";
          } else {
            this.$vs.notify({
              title: "Hata",
              text: mps.HATA_MESAJI,
              color: "danger",
              position: "top-center",
            });
            this.$vs.loading.close();
            this.mps2Code = "";
            return;
          }
        } else {
          this.$vs.loading.close();
        }
      }
      this.$vs.loading.close();
    },
    async mpsleriGetir(kriter) {
      this.mpsNoPopup = false;
      this.selectMpsKriter = kriter; // buradan hangi alanı dolduracağımı belirleyeceğim
      this.mpsNoList = [];

      if (kriter == "mps1") {
        if (this.mps1Read == true) {
          this.$vs.notify({
            title: "Uyarı",
            text: "MPS Dolu Seçim Yapılamaz...!",
            color: "danger",
            position: "top-center",
          });
          return;
        } else {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
            metin2: "1",
            queryKey: "Uts3MpsSecList",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                this.mpsNoList = satirlar;
                this.mpsNoPopup = true;
              } else {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "İş Emirleri Bulunamadı...",
                  color: "warning",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        }
      }
      if (kriter == "mps2") {
        if (this.mps2Read == true) {
          this.$vs.notify({
            title: "Uyarı",
            text: "MPS Dolu Seçim Yapılamaz...!",
            color: "danger",
            position: "top-center",
          });
          return;
        } else {
          this.$vs.loading();
          this.kriterler1 = {
            metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
            metin2: "2",
            queryKey: "Uts3MpsSecList",
          };
          this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
            .then((response) => {
              this.$vs.loading.close();
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                this.mpsNoList = satirlar;
                this.mpsNoPopup = true;
              } else {
                this.$vs.notify({
                  title: "Uyarı",
                  text: "İş Emirleri Bulunamadı...",
                  color: "warning",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        }
      }
    },
    // Üretim Başla ve Bitir
    async mpsBitirMacroGonder(tezgah) {
      var jsonmodel = {
        TEZGAH: tezgah,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts3MpsBitirTransferIslemleri",
      };
      var response = await this.$http.post("Com/RunMacroWithAuth", request);
    },
    async mpsBitir(mps) {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `MPS Bitir`,
        text: "MPS Bitirmek İstediğinizden Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var req = {
            queryKey: "Uts3MpsBitirInsert",
            args: [
              {
                key: "@MPSNO",
                value: mps.MPSNO,
              },
              {
                key: "@VARDIYA",
                value: this.EVRAK.VARDIYA,
              },
              {
                key: "@TEZGAH",
                value: this.EVRAK.TEZGAH,
              },
              {
                key: "@OPERATOR",
                value: this.EVRAK.OPERATOR,
              },
              {
                key: "@YRDOPR",
                value: this.EVRAK.YRDOPR,
              },
              {
                key: "@KSOP1",
                value: this.EVRAK.KSOP1,
              },
              {
                key: "@KSOP2",
                value: this.EVRAK.KSOP2,
              },
              {
                key: "@KSOP3",
                value: this.EVRAK.KSOP3,
              },
              {
                key: "@MNOP1",
                value: this.EVRAK.MNOP1,
              },
              {
                key: "@MNOP2",
                value: this.EVRAK.MNOP2,
              },
              {
                key: "@MNOP3",
                value: this.EVRAK.MNOP3,
              },
              {
                key: "@KOD",
                value: mps.KOD,
              },
            ],
          };
          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.mpsBitirMacroGonder(this.EVRAK.TEZGAH);
                this.Uts3MailSend(
                  satir[0].TOMAIL,
                  satir[0].ICERIK,
                  satir[0].BASLIK,
                  satir[0].CC
                );

                this.EkranVerileriniGetir();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İş Emri Tamamlandı..",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
              }
            })
            .catch((error) => {
              this.EkranVerileriniGetir();
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async Uts3MailSend(TOMAIL, ICERIK, BASLIK, CC) {
      this.kriterler1 = {
        metin1: TOMAIL,
        metin2: CC,
        metin3: "",
        metin4: BASLIK,
        metin5: ICERIK,
        queryKey: "Uts3MailGonder",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
    },
    async mpsBaslaInsert(mps) {
      if (mps.MPSNO == "" || this.Tarih == "") {
        this.$vs.dialog({
          title: "Hata",
          text: "Mps veya Tarih Boş olamaz..!",
          color: "danger",
          acceptText: "Tamam",
        });
        return;
      }
      if (mps.EKRANSIRA == 0 || mps.EKRANSIRA == null) {
        this.$vs.dialog({
          title: "Hata",
          text: "Ekran Sıra 0 Olamaz..!",
          color: "danger",
          acceptText: "Tamam",
        });
        return;
      }
      var req = {
        queryKey: "Uts3MpsBaslaInsert",
        args: [
          {
            key: "@EKRANSIRA",
            value: mps.EKRANSIRA.toString(),
          },
          {
            key: "@MPSNO",
            value: mps.MPSNO,
          },
          {
            key: "@VARDIYA",
            value: this.EVRAK.VARDIYA,
          },
          {
            key: "@TEZGAH",
            value: this.EVRAK.TEZGAH,
          },
          {
            key: "@OPERATOR",
            value: this.EVRAK.OPERATOR,
          },
          {
            key: "@YRDOPR",
            value: this.EVRAK.YRDOPR,
          },
          {
            key: "@KSOP1",
            value: this.EVRAK.KSOP1,
          },
          {
            key: "@KSOP2",
            value: this.EVRAK.KSOP2,
          },
          {
            key: "@KSOP3",
            value: this.EVRAK.KSOP3,
          },
          {
            key: "@MNOP1",
            value: this.EVRAK.MNOP1,
          },
          {
            key: "@MNOP2",
            value: this.EVRAK.MNOP2,
          },
          {
            key: "@MNOP3",
            value: this.EVRAK.MNOP3,
          },
          {
            key: "@KOD",
            value: mps.KOD,
          },
          {
            key: "@TARIH",
            value: this.Tarih,
          },
        ],
      };
      this.$http
        .post("v1/Dynamic/GetAllWithParams", req)
        .then((response) => {
          if (response.status == 200) {
            var satir = JSON.parse(response.data.data.dataJson);
            this.Uts3MailSend(
              satir[0].TOMAIL,
              satir[0].ICERIK,
              satir[0].BASLIK,
              ""
            );

            this.EkranVerileriniGetir();
            this.$vs.notify({
              title: "Başarılı",
              text: "İş Emri Başlatıldı..",
              color: "success",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.EkranVerileriniGetir();
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async mpsBasla(item) {
      if (item == "mps1") {
        if (this.MPS1.MPSNO == "" || this.Tarih == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Mps 1 veya Tarih Boş olamaz..!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        if (this.MPS1.EKRANSIRA == 0) {
          this.$vs.dialog({
            title: "Hata",
            text: "Ekran Sıra 0 Olamaz..!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        if (this.MPS1.VARDIYA == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Vardiya Boş Olamaz...!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }

        if (this.EVRAK.OPERATOR == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Operator Boş Olamaz...!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `MPS 1 BAŞLAT`,
          text: "MPS 1 Başlatmak İstediğinizden Eminmisiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
            var jsonmodel = {
              TZG: this.EVRAK.TEZGAH,
              VRD: this.EVRAK.VARDIYA,
              OPRT1: this.EVRAK.OPERATOR,
              OPRT2: this.EVRAK.YRDOPR,
              KSOPRT1: this.EVRAK.KSOP1,
              KSOPRT2: this.EVRAK.KSOP2,
              KSOPRT3: this.EVRAK.KSOP3,
              MNOPRT1: this.EVRAK.MNOP1,
              MNOPRT2: this.EVRAK.MNOP2,
              MNOPRT3: this.EVRAK.MNOP3,
              MPS1: this.MPS1.MPSNO,
              MPS2: this.MPS2.MPSNO,
              SUPUSERSEBEP: this.superUserDesc,
              ROWTYPE: "OB",
            };
            var jsonconvert = JSON.stringify(jsonmodel);
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: jsonconvert,
              MacroKey: "Uts3MpsBaslaKontroller",
            };
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  await this.mpsBaslaInsert(this.MPS1);
                } else {
                  this.$vs.loading.close();
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata..",
                    text: response.message,
                    acceptText: "Tamam",
                  });
                }
              })
              .catch((response) => {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: "Hata",
                  text: response.message,
                  color: "danger",
                  acceptText: "Tamam",
                });
              });
          },
        });
      }
      if (item == "mps2") {
        if (this.MPS2.MPSNO == "" || this.Tarih == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Mps 2 veya Tarih Boş olamaz..!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }

        if (this.MPS2.EKRANSIRA == 0) {
          this.$vs.dialog({
            title: "Hata",
            text: "Ekran Sıra 0 Olamaz..!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        if (this.MPS2.VARDIYA == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Vardiya Boş Olamaz...!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        if (this.EVRAK.OPERATOR == "") {
          this.$vs.dialog({
            title: "Hata",
            text: "Operator Boş Olamaz...!",
            color: "danger",
            acceptText: "Tamam",
          });
          return;
        }
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `MPS 2 BAŞLAT`,
          text: "MPS 2 Başlatmak İstediğinizden Eminmisiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
            var jsonmodel = {
              TZG: this.EVRAK.TEZGAH,
              VRD: this.EVRAK.VARDIYA,
              OPRT1: this.EVRAK.OPERATOR,
              OPRT2: this.EVRAK.YRDOPR,
              KSOPRT1: this.EVRAK.KSOP1,
              KSOPRT2: this.EVRAK.KSOP2,
              KSOPRT3: this.EVRAK.KSOP3,
              MNOPRT1: this.EVRAK.MNOP1,
              MNOPRT2: this.EVRAK.MNOP2,
              MNOPRT3: this.EVRAK.MNOP3,
              MPS1: this.MPS1.MPSNO,
              MPS2: this.MPS2.MPSNO,
              SUPUSERSEBEP: this.superUserDesc,
              ROWTYPE: "OB",
            };
            var jsonconvert = JSON.stringify(jsonmodel);
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: jsonconvert,
              MacroKey: "Uts3MpsBaslaKontroller",
            };
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  await this.mpsBaslaInsert(this.MPS2);
                } else {
                  this.$vs.loading.close();
                  this.$vs.dialog({
                    color: "danger",
                    title: "Hata..",
                    text: response.message,
                    acceptText: "Tamam",
                  });
                }
              })
              .catch((response) => {
                this.$vs.loading.close();
                this.$vs.dialog({
                  title: "Hata",
                  text: response.message,
                  color: "danger",
                  acceptText: "Tamam",
                });
              });
          },
        });
      }
    },
    async btnMpsBaslatBitir() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Tezgah Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Burada yeni kontrol vardiyanın devam edip etmediği...
      var vardiyaDurum = await this.vardiyaGuncelmi(
        this.EVRAK.TEZGAH,
        this.EVRAK.VRDDEVAM
      );
      if (vardiyaDurum == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Ekran Güncel Değil..",
          color: "warning",
          position: "top-center",
        });
        return;
      } else {
        if (vardiyaDurum.length > 0) {
          if (vardiyaDurum[0].SONUC == "1") {
            //devam
          } else {
            this.$vs.dialog({
              color: "danger",
              title: "Hata..",
              text: vardiyaDurum[0].ACIKLAMA,
              acceptText: "Tamam",
            });
            return;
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
      //
      if (this.EVRAK.OPERATOR == "" || this.EVRAK.OPERATOR == null) {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Operator Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (this.EVRAK.VRDDEVAM == "0" && this.EVRAK.DEVAM == "1") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Vardiya Bitirilmiş Durumda...",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      // Eğer operator boş değilse diğer operatorleri kontrol altına alacağım...
      var degerler = {
        ANA_OPRT: 0,
        KESIM_OPRT: 0,
        MONTAJ_OPRT: 0,
      };
      if (this.EVRAK.OPERATOR) degerler.ANA_OPRT++;
      if (this.EVRAK.YRDOPR) degerler.ANA_OPRT++;
      // Kesim Operatörleri (KSOP1, KSOP2, KSOP3)
      ["KSOP1", "KSOP2", "KSOP3"].forEach((key) => {
        if (this.EVRAK[key]) degerler.KESIM_OPRT++;
      });
      // Montaj Operatörleri (MNOP1, MNOP2, MNOP3)
      ["MNOP1", "MNOP2", "MNOP3"].forEach((key) => {
        if (this.EVRAK[key]) degerler.MONTAJ_OPRT++;
      });
      //console.log("Evrak Bilgileri =>", this.EVRAK);
      //console.log("MPS1 Bilgileri =>", this.MPS1);
      //console.log("MPS2 Bilgileri =>", this.MPS2);
      //console.log("Operator Sayıları =>", degerler);

      if (this.MPS1.MPSNO != "" && this.MPS2.MPSNO != "") {
        if (this.selectedOption1 == false && this.selectedOption2 == false) {
          this.$vs.notify({
            title: "Uyarı",
            text: "Lütfen İş Emirlerinden Birini Seçiniz..!",
            color: "warning",
            position: "top-center",
          });
          return;
        } else if (
          this.selectedOption1 == true &&
          this.selectedOption2 == false
        ) {
          if (this.MPS1.MPSNO != "") {
            if (this.MPS1.ALTID > 0) {
              this.mpsBitir(this.MPS1);
            } else if (this.MPS1.ALTID == 0) {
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
                  if (this.admin == 1) {
                    var uyumKontrol = await this.tezgahUyumKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS1.MPSNO
                    );
                    if (uyumKontrol.length > 0) {
                      var uyum = uyumKontrol[0];
                      if (uyum.SONUC == 1) {
                        //// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Adminim..
                        this.mpsBasla("mps1");
                      } else {
                        this.$vs.notify({
                          title: "Hata..",
                          text: uyum.ACIKLAMA,
                          color: "danger",
                          position: "top-center",
                        });
                        return;
                      }
                    }
                  } else if (this.admin == 0) {
                    var planKont = await this.planKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS1.MPSNO
                    );
                    if (planKont.length > 0) {
                      var plan = planKont[0];
                      if (plan.SONUC == 1) {
                        var uyumKontrol = await this.tezgahUyumKontrol(
                          this.EVRAK.TEZGAH,
                          this.MPS1.MPSNO
                        );
                        if (uyumKontrol.length > 0) {
                          var uyum = uyumKontrol[0];
                          if (uyum.SONUC == 1) {
                            var oprtSayi = await this.operatorSayilariGetir(
                              this.EVRAK.TEZGAH,
                              this.MPS1.MPSNO
                            );
                            if (oprtSayi.length > 0) {
                              var optSay = oprtSayi[0];
                              if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Ana Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              if (
                                optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT
                              ) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Kesim Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              if (
                                optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT
                              ) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Montaj Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayılar kontrol edildi..
                              this.mpsBasla("mps1");
                            } else {
                              /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayı kontrol yok
                              this.mpsBasla("mps1");
                            }
                          } else {
                            this.$vs.notify({
                              title: "Hata..",
                              text: uyum.ACIKLAMA,
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                        }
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
          }
        } else if (
          this.selectedOption1 == false &&
          this.selectedOption2 == true
        ) {
          if (this.MPS2.MPSNO != "") {
            if (this.MPS2.ALTID > 0) {
              this.mpsBitir(this.MPS2);
            } else if (this.MPS2.ALTID == 0) {
              var ekranDurum = await this.ekranGuncelMi(
                this.EVRAK.TEZGAH,
                this.MPS2.MPSNO,
                "OB"
              );
              if (ekranDurum.length > 0) {
                var durum = ekranDurum[0];
                if (durum.EKRAN_GUNCELMI == 1) {
                  this.EVRAK.VARDIYA = durum.VRD;
                  this.Tarih = durum.TARIH;
                  if (this.admin == 1) {
                    var uyumKontrol = await this.tezgahUyumKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS2.MPSNO
                    );
                    if (uyumKontrol.length > 0) {
                      var uyum = uyumKontrol[0];
                      if (uyum.SONUC == 1) {
                        //// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Adminim..
                        this.mpsBasla("mps2");
                      } else {
                        this.$vs.notify({
                          title: "Hata..",
                          text: uyum.ACIKLAMA,
                          color: "danger",
                          position: "top-center",
                        });
                        return;
                      }
                    }
                  } else if (this.admin == 0) {
                    var planKont = await this.planKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS2.MPSNO
                    );
                    if (planKont.length > 0) {
                      var plan = planKont[0];
                      if (plan.SONUC == 1) {
                        var uyumKontrol = await this.tezgahUyumKontrol(
                          this.EVRAK.TEZGAH,
                          this.MPS2.MPSNO
                        );
                        if (uyumKontrol.length > 0) {
                          var uyum = uyumKontrol[0];
                          if (uyum.SONUC == 1) {
                            var oprtSayi = await this.operatorSayilariGetir(
                              this.EVRAK.TEZGAH,
                              this.MPS2.MPSNO
                            );
                            if (oprtSayi.length > 0) {
                              var optSay = oprtSayi[0];
                              if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Ana Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              if (
                                optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT
                              ) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Kesim Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              if (
                                optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT
                              ) {
                                this.$vs.notify({
                                  title: "Hata..",
                                  text: "Montaj Operator Sayısı Yetersiz...!",
                                  color: "danger",
                                  position: "top-center",
                                });
                                return;
                              }
                              /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayılar kontrol edildi..
                              this.mpsBasla("mps2");
                            } else {
                              /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayı kontrol yok
                              this.mpsBasla("mps2");
                            }
                          } else {
                            this.$vs.notify({
                              title: "Hata..",
                              text: uyum.ACIKLAMA,
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                        }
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
          }
        }
      } else if (this.MPS1.MPSNO != "" && this.MPS2.MPSNO == "") {
        if (this.MPS1.ALTID > 0) {
          this.mpsBitir(this.MPS1);
        } else if (this.MPS1.ALTID == 0) {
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
              if (this.admin == 1) {
                var uyumKontrol = await this.tezgahUyumKontrol(
                  this.EVRAK.TEZGAH,
                  this.MPS1.MPSNO
                );
                if (uyumKontrol.length > 0) {
                  var uyum = uyumKontrol[0];
                  if (uyum.SONUC == 1) {
                    //// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Adminim..
                    this.mpsBasla("mps1");
                  } else {
                    this.$vs.notify({
                      title: "Hata..",
                      text: uyum.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              } else if (this.admin == 0) {
                var planKont = await this.planKontrol(
                  this.EVRAK.TEZGAH,
                  this.MPS1.MPSNO
                );
                if (planKont.length > 0) {
                  var plan = planKont[0];
                  if (plan.SONUC == 1) {
                    var uyumKontrol = await this.tezgahUyumKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS1.MPSNO
                    );
                    if (uyumKontrol.length > 0) {
                      var uyum = uyumKontrol[0];
                      if (uyum.SONUC == 1) {
                        var oprtSayi = await this.operatorSayilariGetir(
                          this.EVRAK.TEZGAH,
                          this.MPS1.MPSNO
                        );
                        if (oprtSayi.length > 0) {
                          var optSay = oprtSayi[0];
                          if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Ana Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          if (optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Kesim Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          if (optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Montaj Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayılar kontrol edildi..
                          this.mpsBasla("mps1");
                        } else {
                          /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayı kontrol yok
                          this.mpsBasla("mps1");
                        }
                      } else {
                        this.$vs.notify({
                          title: "Hata..",
                          text: uyum.ACIKLAMA,
                          color: "danger",
                          position: "top-center",
                        });
                        return;
                      }
                    }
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
        if (this.MPS2.ALTID > 0) {
          this.mpsBitir(this.MPS2);
        } else if (this.MPS2.ALTID == 0) {
          var ekranDurum = await this.ekranGuncelMi(
            this.EVRAK.TEZGAH,
            this.MPS2.MPSNO,
            "OB"
          );
          if (ekranDurum.length > 0) {
            var durum = ekranDurum[0];
            if (durum.EKRAN_GUNCELMI == 1) {
              this.EVRAK.VARDIYA = durum.VRD;
              this.Tarih = durum.TARIH;
              if (this.admin == 1) {
                var uyumKontrol = await this.tezgahUyumKontrol(
                  this.EVRAK.TEZGAH,
                  this.MPS2.MPSNO
                );
                if (uyumKontrol.length > 0) {
                  var uyum = uyumKontrol[0];
                  if (uyum.SONUC == 1) {
                    //// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Adminim..
                    this.mpsBasla("mps2");
                  } else {
                    this.$vs.notify({
                      title: "Hata..",
                      text: uyum.ACIKLAMA,
                      color: "danger",
                      position: "top-center",
                    });
                    return;
                  }
                }
              } else if (this.admin == 0) {
                var planKont = await this.planKontrol(
                  this.EVRAK.TEZGAH,
                  this.MPS2.MPSNO
                );
                if (planKont.length > 0) {
                  var plan = planKont[0];
                  if (plan.SONUC == 1) {
                    var uyumKontrol = await this.tezgahUyumKontrol(
                      this.EVRAK.TEZGAH,
                      this.MPS2.MPSNO
                    );
                    if (uyumKontrol.length > 0) {
                      var uyum = uyumKontrol[0];
                      if (uyum.SONUC == 1) {
                        var oprtSayi = await this.operatorSayilariGetir(
                          this.EVRAK.TEZGAH,
                          this.MPS2.MPSNO
                        );
                        if (oprtSayi.length > 0) {
                          var optSay = oprtSayi[0];
                          if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Ana Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          if (optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Kesim Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          if (optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT) {
                            this.$vs.notify({
                              title: "Hata..",
                              text: "Montaj Operator Sayısı Yetersiz...!",
                              color: "danger",
                              position: "top-center",
                            });
                            return;
                          }
                          /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayılar kontrol edildi..
                          this.mpsBasla("mps2");
                        } else {
                          /// İş emrini başlatacak makro Fonksiyonuna gidebilirim...! Sayı kontrol yok
                          this.mpsBasla("mps2");
                        }
                      } else {
                        this.$vs.notify({
                          title: "Hata..",
                          text: uyum.ACIKLAMA,
                          color: "danger",
                          position: "top-center",
                        });
                        return;
                      }
                    }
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
    //
    async btnVardiyaBaslat() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Seçimi Boş Olamaz...",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (this.EVRAK.OPERATOR == "" || this.EVRAK.OPERATOR == null) {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Operator Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (this.EVRAK.DEVAM == "1" && this.EVRAK.VRDDEVAM == "0") {
        //// Operator Kontrol Alanı
        var degerler = {
          ANA_OPRT: 0,
          KESIM_OPRT: 0,
          MONTAJ_OPRT: 0,
        };
        if (this.EVRAK.OPERATOR) degerler.ANA_OPRT++;
        if (this.EVRAK.YRDOPR) degerler.ANA_OPRT++;
        // Kesim Operatörleri (KSOP1, KSOP2, KSOP3)
        ["KSOP1", "KSOP2", "KSOP3"].forEach((key) => {
          if (this.EVRAK[key]) degerler.KESIM_OPRT++;
        });
        // Montaj Operatörleri (MNOP1, MNOP2, MNOP3)
        ["MNOP1", "MNOP2", "MNOP3"].forEach((key) => {
          if (this.EVRAK[key]) degerler.MONTAJ_OPRT++;
        });

        if (this.MPS1.MPSNO != "") {
          var oprtSayi = await this.operatorSayilariGetir(
            this.EVRAK.TEZGAH,
            this.MPS1.MPSNO
          );
          if (oprtSayi.length > 0) {
            var optSay = oprtSayi[0];
            if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Ana Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
            if (optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Kesim Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
            if (optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Montaj Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
          }
        } else if (this.MPS2.MPSNO != "") {
          var oprtSayi = await this.operatorSayilariGetir(
            this.EVRAK.TEZGAH,
            this.MPS2.MPSNO
          );
          if (oprtSayi.length > 0) {
            var optSay = oprtSayi[0];
            if (optSay.ANA_OPRT_SAYI > degerler.ANA_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Ana Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
            if (optSay.KESIM_OPRT_SAYI > degerler.KESIM_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Kesim Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
            if (optSay.MONTAJ_OPRT_SAYI > degerler.MONTAJ_OPRT) {
              this.$vs.notify({
                title: "Hata..",
                text: "Montaj Operator Sayısı Yetersiz...!",
                color: "danger",
                position: "top-center",
              });
              return;
            }
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İş Emri Boş Olamaz...!",
            color: "danger",
            position: "top-center",
          });

          return;
        }

        // Operator Kontrol Alanı
        var kontrol = await this.vardiyaKontroller();
        if (kontrol == null) {
          this.$vs.loading.close();
          this.$vs.dialog({
            color: "danger",
            title: "Hata..",
            text: response.message,
            acceptText: "Tamam",
          });
          return;
        } else {
          if (kontrol.result != true) {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata..",
              text: response.message,
              acceptText: "Tamam",
            });
            return;
          }
        }

        const aktifMPS =
          this.MPS1.MPSNO !== ""
            ? this.MPS1
            : this.MPS2.MPSNO !== ""
            ? this.MPS2
            : null;

        if (aktifMPS) {
          this.$vs.loading();
          const ekranDurum = await this.ekranGuncelMi(
            this.EVRAK.TEZGAH,
            aktifMPS.MPSNO,
            "VB"
          );

          if (ekranDurum.length > 0 && ekranDurum[0].EKRAN_GUNCELMI === 1) {
            this.$vs.loading.close();
            var durum = ekranDurum[0];
            this.EVRAK.VARDIYA = durum.VRD;
            this.Tarih = durum.TARIH;

            this.$vs.dialog({
              type: "confirm",
              color: "success",
              title: `Vardiya Başlat..`,
              text: "Vardiya Başlatmak İstediğinizden Eminmisiniz ?",
              acceptText: "Evet",
              cancelText: "Vazgeç",
              accept: async () => {
                //Şuraya
                if (this.Tarih == "") {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Tarih Boş Olamaz..!",
                    color: "warning",
                    position: "top-center",
                  });
                  return;
                }
                if (this.EVRAK.VARDIYA == "") {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Vardiya Boş Olamaz..!",
                    color: "warning",
                    position: "top-center",
                  });
                  return;
                }
                if (this.EVRAK.OPERATOR == "") {
                  this.$vs.notify({
                    title: "Uyarı",
                    text: "Operator Boş Olamaz..!",
                    color: "warning",
                    position: "top-center",
                  });
                  return;
                }
                var req = {
                  queryKey: "Uts3VardiyaBaslaInsert",
                  args: [
                    {
                      key: "@TEZGAH",
                      value: this.EVRAK.TEZGAH,
                    },
                    {
                      key: "@OPERATOR",
                      value: this.EVRAK.OPERATOR,
                    },
                    {
                      key: "@YRDOPR",
                      value: this.EVRAK.YRDOPR,
                    },
                    {
                      key: "@KSOP1",
                      value: this.EVRAK.KSOP1,
                    },
                    {
                      key: "@KSOP2",
                      value: this.EVRAK.KSOP2,
                    },
                    {
                      key: "@KSOP3",
                      value: this.EVRAK.KSOP3,
                    },
                    {
                      key: "@MNOP1",
                      value: this.EVRAK.MNOP1,
                    },
                    {
                      key: "@MNOP2",
                      value: this.EVRAK.MNOP2,
                    },
                    {
                      key: "@MNOP3",
                      value: this.EVRAK.MNOP3,
                    },
                    {
                      key: "@TARIH",
                      value: this.Tarih,
                    },
                    {
                      key: "@VARDIYA",
                      value: this.EVRAK.VARDIYA,
                    },
                  ],
                };
                this.$http
                  .post("v1/Dynamic/GetAllWithParams", req)
                  .then((response) => {
                    if (response.status == 200) {
                      var satir = JSON.parse(response.data.data.dataJson);
                      this.EkranVerileriniGetir();
                      this.$vs.notify({
                        title: "Başarılı",
                        text: "Vardiya Başlatıldı...",
                        color: "success",
                        position: "top-center",
                      });
                    }
                  })
                  .catch((error) => {
                    this.EkranVerileriniGetir();
                    this.$vs.loading.close();
                    this.$vs.notify({
                      title: "Hata",
                      text: error.response.data,
                      color: "danger",
                      position: "top-center",
                    });
                  });
              },
            });
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Uyarı",
              text: "Ekran Güncel Değil..",
              color: "warning",
              position: "top-center",
            });
            return;
          }
        } else {
          this.$vs.notify({
            title: "Uyarı",
            text: "Tezgahta İş Emri Bulunamadı..",
            color: "warning",
            position: "top-center",
          });
          return;
        }
      } else if (this.EVRAK.DEVAM == "1" && this.EVRAK.VRDDEVAM == "1") {
        this.$vs.notify({
          title: "Uyarı",
          text: "Vardiya Devam Ediyor..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
    },
    async vardiyaKontroller() {
      this.$vs.loading();
      try {
        const jsonmodel = {
          TZG: this.EVRAK.TEZGAH,
          VRD: this.EVRAK.VARDIYA,
          OPRT1: this.EVRAK.OPERATOR,
          OPRT2: this.EVRAK.YRDOPR,
          KSOPRT1: this.EVRAK.KSOP1,
          KSOPRT2: this.EVRAK.KSOP2,
          KSOPRT3: this.EVRAK.KSOP3,
          MNOPRT1: this.EVRAK.MNOP1,
          MNOPRT2: this.EVRAK.MNOP2,
          MNOPRT3: this.EVRAK.MNOP3,
          MPS1: this.MPS1.MPSNO,
          MPS2: this.MPS2.MPSNO,
          SUPUSERSEBEP: this.superUserDesc,
          ROWTYPE: "VB",
        };

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(jsonmodel),
          MacroKey: "Uts3MpsBaslaKontroller",
        };

        const response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          request
        );
        const response = JSON.parse(response0.data.data);

        if (response.result === true) {
          return response;
        } else {
          this.$vs.dialog({
            color: "danger",
            title: "Hata..",
            text: response.message,
            acceptText: "Tamam",
          });
          return null;
        }
      } catch (error) {
        this.$vs.dialog({
          title: "Hata",
          text: error.message || "Bilinmeyen hata",
          color: "danger",
          acceptText: "Tamam",
        });
        return null;
      } finally {
        this.$vs.loading.close();
      }
    },
    //
    async btnVardiyaBitir() {
      if (this.EVRAK.VRDID == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Çalışmıyor..",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.EVRAK.VRDID > 0 &&
        this.EVRAK.VRDDEVAM == "1" &&
        this.EVRAK.DEVAM == "1"
      ) {
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `Vardiya Bitir..`,
          text: "Vardiya Bitirmek İstediğinizden Eminmisiniz ?",
          acceptText: "Evet",
          cancelText: "Vazgeç",
          accept: async () => {
            this.$vs.loading();
            var req = {
              queryKey: "Uts3VardiyaBitirInsert",
              args: [
                {
                  key: "@TEZGAH",
                  value: this.EVRAK.TEZGAH,
                },
                {
                  key: "@OPERATOR",
                  value: this.EVRAK.OPERATOR,
                },
                {
                  key: "@YRDOPR",
                  value: this.EVRAK.YRDOPR,
                },
                {
                  key: "@KSOP1",
                  value: this.EVRAK.KSOP1,
                },
                {
                  key: "@KSOP2",
                  value: this.EVRAK.KSOP2,
                },
                {
                  key: "@KSOP3",
                  value: this.EVRAK.KSOP3,
                },
                {
                  key: "@MNOP1",
                  value: this.EVRAK.MNOP1,
                },
                {
                  key: "@MNOP2",
                  value: this.EVRAK.MNOP2,
                },
                {
                  key: "@MNOP3",
                  value: this.EVRAK.MNOP3,
                },
              ],
            };
            this.$http
              .post("v1/Dynamic/GetAllWithParams", req)
              .then((response) => {
                if (response.status == 200) {
                  var satir = JSON.parse(response.data.data.dataJson);
                  this.EkranVerileriniGetir();
                  this.$vs.notify({
                    title: "Başarılı",
                    text: "Vardiya Durduruldu...",
                    color: "success",
                    position: "top-center",
                  });
                }
              })
              .catch((error) => {
                this.EkranVerileriniGetir();
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text: error.response.data,
                  color: "danger",
                  position: "top-center",
                });
              });
          },
        });
      } else {
        this.$vs.notify({
          title: "Uyarı",
          text: "Vardiya Bitirilmiş Durumda...",
          color: "warning",
          position: "top-center",
        });
        return;
      }
    },
    /////////////////// Tab 4
    async btnUrunEtiketiAl() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
        metin2: this.MPS1 && this.MPS1.MPSNO ? this.MPS1.MPSNO : "",
        metin3: this.MPS2 && this.MPS2.MPSNO ? this.MPS2.MPSNO : "",
        queryKey: "Uts3ManUrtFormSecim",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            if (satir.EKRAN_ACILACAKMI == 1) {
              if (satir.FORM_KODU == "FORM2") {
                // Form 2 açılacak bitince
                this.malEvrak = this.EVRAK;
                this.malMps1 = this.MPS1;
                this.malMps2 = this.MPS2;
                this.activeTabIndex = 4;
              } else if (satir.FORM_KODU == "FORM1") {
                // Form 1 açılacak bitince
                this.formEvrak = this.EVRAK;
                this.formMps1 = this.MPS1;
                this.formMps2 = this.MPS2;
                this.activeTabIndex = 3;
              } else if (satir.FORM_KODU == "FORM3") {
                // Form 1 açılacak bitince
                this.manEvrak = this.EVRAK;
                this.manMps1 = this.MPS1;
                this.manMps2 = this.MPS2;
                this.activeTabIndex = 6;
              }
            } else if (satir.EKRAN_ACILACAKMI == 0) {
              //Burada direk macro tetiklenecek...
              this.manuelMacro();
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async manuelMacro() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Manuel Etiket`,
        text: "Manuel Üretim Yapmak İstediğinize Eminmisiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          const aktifMPS =
            this.MPS1.MPSNO !== ""
              ? this.MPS1
              : this.MPS2.MPSNO !== ""
              ? this.MPS2
              : null;
          var jsonmodel = {
            TEZGAH: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
            VARDIYA: this.EVRAK && this.EVRAK.VARDIYA ? this.EVRAK.VARDIYA : "",
            SECILEN_MPS: aktifMPS,
            ERPUSER: this.user.erpUserName,
            MN_SEBEP: "",
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3ManuelUretimYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Etiket Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$emit("some-event"); // parent'ta tanımlı methodu tetikler
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    // Tezgah popup
    async btnTezgahGetir() {
      if (this.tezgahChange == 0) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Tezgah Değiştirme Yetkiniz Yok..!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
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
        this.femBilgisiGetir();
      }
    },
    // Çoklu Operator Seçme
    async OperatorlerAc() {
      this.operatorAdEsle();
      this.OperatorSecPopup = true;
    },
    async operatorAdEsle() {
      const fields = [
        "KSOP1",
        "KSOP2",
        "KSOP3",
        "MNOP1",
        "MNOP2",
        "MNOP3",
        "YRDOPR",
        "OPERATOR",
      ];

      fields.forEach((field) => {
        this.TEXT[field] = "";
        const kod = this.EVRAK[field];
        if (kod) {
          const match = this.operatorler.find((op) => op.KOD === kod);
          if (match) {
            this.TEXT[field] = match.AD;
          }
        }
      });
    },
    async cokluOperatorSec(item) {
      this.selectedCokluRole = item;
      this.selectedCokluOperator = "";
      this.searchOperator = "";
      this.$refs.operatorTable.clearSelected();
      this.OperatorlerPopup = true;
    },
    onRowCoklu(items) {
      if (items.length > 0) {
        this.selectedCokluOperator = items[0].KOD;
      } else {
        this.selectedCokluOperator = null;
      }
    },
    async operatorCikis(item) {
      if (item == "YRDOPR") {
        var teyit = await this.validateOperators(this.EVRAK.YRDOPR, item);
        if (teyit == false) {
          this.EVRAK.YRDOPR = "";
          return;
        }
      } else if (item == "KSOP1") {
        var teyit = await this.validateOperators(this.EVRAK.KSOP1, item);
        if (teyit == false) {
          this.EVRAK.KSOP1 = "";
          return;
        }
      } else if (item == "KSOP2") {
        var teyit = await this.validateOperators(this.EVRAK.KSOP2, item);
        if (teyit == false) {
          this.EVRAK.KSOP2 = "";
          return;
        }
      } else if (item == "KSOP3") {
        var teyit = await this.validateOperators(this.EVRAK.KSOP3, item);
        if (teyit == false) {
          this.EVRAK.KSOP3 = "";
          return;
        }
      } else if (item == "MNOP1") {
        var teyit = await this.validateOperators(this.EVRAK.MNOP1, item);
        if (teyit == false) {
          this.EVRAK.MNOP1 = "";
          return;
        }
      } else if (item == "MNOP2") {
        var teyit = await this.validateOperators(this.EVRAK.MNOP2, item);
        if (teyit == false) {
          this.EVRAK.MNOP2 = "";
          return;
        }
      } else if (item == "MNOP3") {
        var teyit = await this.validateOperators(this.EVRAK.MNOP3, item);
        if (teyit == false) {
          this.EVRAK.MNOP3 = "";
          return;
        }
      } else if (item == "OPERATOR") {
        var teyit = await this.validateOperators(this.EVRAK.OPERATOR, item);
        if (teyit == false) {
          this.EVRAK.OPERATOR = "";
          return;
        }
      }

      this.$vs.loading();
      if (item == "YRDOPR") {
        var ope = await this.operatorKontrol(
          this.EVRAK.YRDOPR,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.YRDOPR = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.YRDOPR = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.YRDOPR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP1") {
        var ope = await this.operatorKontrol(
          this.EVRAK.KSOP1,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP1 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP1 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.EVRAK.KSOP1 = "";
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP2") {
        var ope = await this.operatorKontrol(
          this.EVRAK.KSOP2,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP2 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP2 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.KSOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP3") {
        var ope = await this.operatorKontrol(
          this.EVRAK.KSOP3,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP3 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP3 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.KSOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP1") {
        var ope = await this.operatorKontrol(
          this.EVRAK.MNOP1,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP1 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP1 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP1 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP2") {
        var ope = await this.operatorKontrol(
          this.EVRAK.MNOP2,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP2 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP2 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP3") {
        var ope = await this.operatorKontrol(
          this.EVRAK.MNOP3,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP3 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP3 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "OPERATOR") {
        var ope = await this.operatorKontrol(
          this.EVRAK.OPERATOR,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.OPERATOR = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.OPERATOR = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.OPERATOR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      }
      this.OperatorlerPopup = false;
    },
    async operatorSec(item) {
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
      var teyit = await this.validateOperators(
        this.selectedCokluOperator,
        item
      );
      if (teyit == false) {
        if (item == "YRDOPR") {
          this.EVRAK.YRDOPR = "";
        } else if (item == "KSOP1") {
          this.EVRAK.KSOP1 = "";
        } else if (item == "KSOP2") {
          this.EVRAK.KSOP2 = "";
        } else if (item == "KSOP3") {
          this.EVRAK.KSOP3 = "";
        } else if (item == "MNOP1") {
          this.EVRAK.MNOP1 = "";
        } else if (item == "MNOP2") {
          this.EVRAK.MNOP2 = "";
        } else if (item == "MNOP3") {
          this.EVRAK.MNOP3 = "";
        } else if (item == "OPERATOR") {
          this.EVRAK.OPERATOR = "";
        }
        return;
      }
      this.$vs.loading();
      if (item == "YRDOPR") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.YRDOPR = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.YRDOPR = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.YRDOPR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP1") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP1 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP1 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.EVRAK.KSOP1 = "";
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP2") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP2 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP2 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.KSOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "KSOP3") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.KSOP3 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.KSOP3 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.KSOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP1") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP2 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP1 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP1 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP2") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP2 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP2 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP2 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "MNOP3") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.MNOP3 = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.MNOP3 = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.MNOP3 = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      } else if (item == "OPERATOR") {
        var ope = await this.operatorKontrol(
          this.selectedCokluOperator,
          this.EVRAK.TEZGAH
        );
        if (ope.length > 0) {
          if (ope[0].SONUC == 0) {
            this.$vs.loading.close();
            this.EVRAK.OPERATOR = "";
            this.$vs.notify({
              title: "Hata",
              text: ope[0].ACIKLAMA,
              color: "danger",
              position: "top-center",
            });
            return;
          } else if (ope[0].SONUC == 1) {
            this.EVRAK.OPERATOR = ope[0].KOD;
            this.$vs.notify({
              title: "Başarılı",
              text: "Operator Eklendi..",
              color: "success",
              position: "top-center",
            });
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
          }
        } else {
          this.$vs.loading.close();
          this.EVRAK.OPERATOR = "";
          this.$vs.notify({
            title: "Hata",
            text: "Operator Bulunamadı..!",
            color: "danger",
            position: "top-center",
          });
        }
      }
      this.operatorAdEsle();
      this.OperatorlerPopup = false;
    },
    validateOperators(name, alan) {
      if (
        name == "" ||
        name == null ||
        name == undefined ||
        alan == "" ||
        alan == null ||
        alan == undefined
      ) {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Operator Bulunamadı..",
          color: "warning",
          position: "top-center",
        });
        return false;
      }
      const isNameUsed = Object.entries(this.EVRAK).some(
        ([key, val]) => key && key !== alan && val && val === name
      );

      if (isNameUsed) {
        this.$vs.notify({
          title: "Hata..",
          text: "Bu isim zaten başka bir alanda tanımlı!",
          color: "danger",
          position: "top-center",
        });
        return false;
      }

      return true;
    },
    // Sorgu Metodları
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
        await this.ekranTemizle();

        if (result.length > 0) {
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
                  if (element.MPSNO != "") {
                    this.mps1Read = true;
                  }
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
                  if (element.MPSNO != "") {
                    this.mps2Read = true;
                  }
                }
              });

              await this.redUretimMiktarGetir();
              await this.plakaVeriGetir();
              await this.kesimMakineListesiGetir();
              await this.otonomKontrolMethod();
            }
          }
          this.operatorAdEsle();
        }
      } catch (error) {
        this.$vs.loading.close(); // Hata durumunda da loading kapanır.
        this.$vs.notify({
          title: "Hata",
          text: error.response.data,
          color: "danger",
          position: "top-center",
        });
        console.error(error);
      } finally {
        // Bu, her durumda loading'i kapatacak
        this.$vs.loading.close();
      }
    },
    async redUretimMiktarGetir() {
      this.kriterler1 = {
        metin1: this.MPS1.MPSNO,
        metin2: this.MPS2.MPSNO,
        queryKey: "Uts3RetIcinUrtMiktar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var satir = JSON.parse(response.data.data.dataJson);
      if (satir.length > 0) {
        this.redUretim = satir[0];
      }
    },
    async kesimMakineListesiGetir() {
      this.kriterler1 = {
        metin1: this.MPS1.MPSNO,
        metin2: this.MPS2.MPSNO,
        queryKey: "Uts3KesimMakineList",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kesimMakineList = JSON.parse(response.data.data.dataJson);
    },

    async femBilgisiGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
        queryKey: "Uts3FemAnaSayfa",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);

          if (satirlar.length > 0) {
            this.femModel = {
              sonuc: satirlar[0] && satirlar[0].sonuc ? satirlar[0].sonuc : 0,
              bekSayac:
                satirlar[0] && satirlar[0].bekSayac ? satirlar[0].bekSayac : "",
              urtSayac:
                satirlar[0] && satirlar[0].urtSayac ? satirlar[0].urtSayac : "",
            };
            if (satirlar[0].sonuc == 0) {
              this.femModel = {
                sonuc: 0,
                bekSayac: "",
                urtSayac: "",
              };
            }
          } else {
            this.femModel = {
              sonuc: 0,
              bekSayac: "",
              urtSayac: "",
            };
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async plakaVeriGetir() {
      this.kriterler1 = {
        metin1: this.EVRAK.TEZGAH,
        queryKey: "Uts3PlakaGoster",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.utsPlakalar = JSON.parse(response.data.data.dataJson);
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
    async operatorKontrol(personelCode, tezgah) {
      if (personelCode == "" || tezgah == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah,
        metin2: personelCode.toUpperCase(),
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
    async vardiyaGuncelmi(tezgah, vardiya) {
      this.kriterler1 = {
        metin1: tezgah,
        metin2: vardiya,
        queryKey: "Uts3EkranVrdDevamKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async tezgahUyumKontrol(tezgah, mpsno) {
      if (mpsno == "" || tezgah == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah,
        metin2: mpsno,
        queryKey: "Uts3MpsTezgahUyumKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async operatorSayilariGetir(tezgah, mpsno) {
      if (mpsno == "" || tezgah == "") {
        return;
      }
      this.kriterler1 = {
        metin1: tezgah,
        metin2: mpsno,
        queryKey: "Uts3GerekliOperatorSayilari",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    //
    // Tab 5
    async etiketIslemleriGit() {
      if (this.EVRAK.TEZGAH == "" || this.EVRAK.TEZGAH == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.etiketIslemleriEvrak = this.EVRAK;
      this.activeTabIndex = 5;
    },

    //Diger Butonlar Methodları
    async cagriAndon() {
      //let url = "http://appsrv:8080/Cagri/CagriIn";
      let url = "https://cagri.faraero.com/Cagri/CagriIn";

      // Şimdi yeni sekmede aç
      window.open(url, "_blank");
    },
    async maestroGit() {
      let url = "https://faraero.tacosoft.org/Login.aspx";

      // Şimdi yeni sekmede aç
      window.open(url, "_blank");
    },
    async kırmaUniteSec() {
      if (this.EVRAK.TEZGAH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (
        !(
          this.EVRAK.TEZGAH.startsWith("EXT") ||
          this.EVRAK.TEZGAH.startsWith("FRIMO")
        )
      ) {
        this.$vs.dialog({
          title: "Uyarı",
          text: `${this.EVRAK.TEZGAH} tezgahı için bu özellik çalışmıyor.`,
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }
      this.kirmaKods = [];

      this.kriterler1 = {
        metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
        queryKey: "Uts3KirmaKodList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            this.kirmaModel = {
              UNITE: "",
              KRKOD: "",
              SECIM: false,
            };
            this.kirmaKods = satirlar;
            this.butonlarPopup = false;
            this.kirmaPopup = true;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });

      //if()tezgah EXT ile başlıyorsa veya FRIMO ile başlıyorsa bu ekran açılır
      //değilse 'xx tezgahı için bu özellik çalışmıyor.'
    },
    async kirmaSend() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `KIRMA`,
        text: "Onaylamak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();

          var jsonmodel = {
            TEZGAH: this.EVRAK.TEZGAH,
            UNITE: this.kirmaModel.UNITE,
            KRKOD: this.kirmaModel.KRKOD,
            SECIM: this.kirmaModel.SECIM ? 1 : 0,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3KirmaCuvalKontrol",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.kirmaPopup = false;
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "İşlem Başarılı..",
                });
              } else {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Hata..",
                  text: response.message,
                  acceptText: "Tamam",
                });
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.dialog({
                title: "Hata",
                text: response.message,
                color: "danger",
                acceptText: "Tamam",
              });
            });
        },
      });
    },
    async extRenkDegisim() {
      if (this.EVRAK.TEZGAH == "") {
        this.$vs.notify({
          title: "Hata",
          text: "Tezgah Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.EVRAK.TEZGAH.startsWith("EXT")) {
        this.$vs.dialog({
          title: "Uyarı",
          text: `${this.EVRAK.TEZGAH} tezgahı için bu özellik çalışmıyor.`,
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }
      this.renkKodu = "";
      this.butonlarPopup = false;
      this.renkDegisimPopup = true;
    },
    async renkDegisimSend() {
      this.kriterler1 = {
        metin1: this.EVRAK && this.EVRAK.TEZGAH ? this.EVRAK.TEZGAH : "",
        metin2: this.renkKodu,
        queryKey: "Uts3ExtRenkDegisimKontrol",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          if (satirlar.length > 0) {
            var satir = satirlar[0];
            if (satir.SONUC == 1) {
              this.$vs.notify({
                title: "Başarılı",
                text: "İşlem Başarılı...",
                color: "success",
                position: "top-center",
              });
              this.renkDegisimPopup = false;
              this.EkranVerileriniGetir();
            } else if (satir.SONUC != 1) {
              this.$vs.dialog({
                color: "danger",
                title: "Hata..",
                text: satir.ACIKLAMA,
                acceptText: "Tamam",
              });
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async makineParametreleriGetir() {
      //Uts3ParametreAc
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.MPS1 && this.MPS1.MPSNO ? this.MPS1.MPSNO : "",
        metin2: this.MPS2 && this.MPS2.MPSNO ? this.MPS2.MPSNO : "",
        queryKey: "Uts3ParametreAc",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.butonlarPopup = false;
          this.makineParametreleriList = satirlar;
          this.makineParametreleriPopup = true;
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async plakaListesiGetir() {
      this.butonlarPopup = false;
      this.$vs.loading();
      var jsonmodel = {
        TEZGAH: this.EVRAK.TEZGAH,
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts3PlakaExcelListesi",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.loading.close();

            let path = response.data; // Örn: \\filesrv\IATF_16949\...

            // İlk olarak baştaki \\ işaretlerini temizle
            path = path.replace(/^\\\\/, "");

            // Sonra tüm ters slashları (\\) düz slashlara (/) çevir
            path = path.replace(/\\/g, "/");

            // Sonra http://filesrv/... şeklinde kur
            let url = "http://" + path;

            // Şimdi yeni sekmede aç
            window.open(url, "_blank");
            // burada excelpath diye bişey dönecek
          } else {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata..",
              text: response.message,
              acceptText: "Tamam",
            });
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.dialog({
            title: "Hata",
            text: response.message,
            color: "danger",
            acceptText: "Tamam",
          });
        });
    },
    async openMakineParametre(item) {
      let path = item.FULLFILENAME; // Örn: \\filesrv\IATF_16949\...

      // İlk olarak baştaki \\ işaretlerini temizle
      path = path.replace(/^\\\\/, "");

      // Sonra tüm ters slashları (\\) düz slashlara (/) çevir
      path = path.replace(/\\/g, "/");

      // Sonra http://filesrv/... şeklinde kur
      let url = "http://" + path;

      // Şimdi yeni sekmede aç
      window.open(url, "_blank");
    },
    async altMalzemeKontrol() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.MPS1 && this.MPS1.MPSNO ? this.MPS1.MPSNO : "",
        metin2: this.MPS2 && this.MPS2.MPSNO ? this.MPS2.MPSNO : "",
        metin3: this.MPS1 && this.MPS1.KOD ? this.MPS1.KOD : "",
        metin4: this.MPS2 && this.MPS2.KOD ? this.MPS2.KOD : "",
        queryKey: "Uts3AltMlzKontrolList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.butonlarPopup = false;
          this.altMalzemeList = satirlar;
          this.altMalzemePopup = true;
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    // Teknik Metodlar
    async ekranTemizle() {
      this.isActive = false;
      this.selectedTezgah = null;
      this.selectedOption2 = false;
      this.selectedOption1 = false;
      this.mps1Read = false;
      this.mps2Read = false;
      this.mps1Code = "";
      this.mps2Code = "";
      this.Tarih = "";
      this.superUserDesc = "";
      this.selectTezgah = null; // iş listesi için
      this.malEvrak = null; // Malzzeme transfer
      this.malMps1 = null; // Malzzeme transfer
      this.malMps2 = null; // Malzzeme transfer
      this.etiketIslemleriEvrak = null; // Etiket İşlemleri

      this.manEvrak = null; // Malzzeme transfer
      this.manMps1 = null; // Malzzeme transfer
      this.manMps2 = null; // Malzzeme transfer

      this.redUretim = null;
      this.utsPlakalar = [];
      this.kesimMakineList = [];

      this.EVRAK.ALTID = 0;
      this.EVRAK.DEVAM = "";
      this.EVRAK.KSOP1 = "";
      this.EVRAK.KSOP2 = "";
      this.EVRAK.KSOP3 = "";
      this.EVRAK.MNOP1 = "";
      this.EVRAK.MNOP2 = "";
      this.EVRAK.MNOP3 = "";
      this.EVRAK.OPERATOR = "";
      this.EVRAK.VARDIYA = "";
      this.EVRAK.VRDDEVAM = "";
      this.EVRAK.VRDID = 0;
      this.EVRAK.YRDOPR = "";

      this.TEXT.KSOP1 = "";
      this.TEXT.KSOP2 = "";
      this.TEXT.KSOP3 = "";
      this.TEXT.MNOP1 = "";
      this.TEXT.MNOP2 = "";
      this.TEXT.MNOP3 = "";
      this.TEXT.OPERATOR = "";
      this.TEXT.YRDOPR = "";

      // console.log("TEZGAH =>", this.EVRAK.TEZGAH);
      //this.EVRAK.TEZGAH = this.user.erpUserName; // Tezgah kişinin ERP user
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

    getBorderColor(durum) {
      switch (durum) {
        case "1":
          return "#3FCD7E !important";
        case "0":
          return "#C37DC4 !important";
        case "":
          return "#fff !important";
        default:
          return "#fff !important";
      }
    },
    async closeModal() {
      this.OperatorSecPopup = false;
      this.OperatorlerPopup = false;
    },
    //
    // Tab methodları
    async backButton() {
      this.activeTabIndex = 0;
      this.selectTezgah = null;
      this.malEvrak = null;
      this.malMps1 = null;
      this.malMps2 = null;
      this.manEvrak = null;
      this.manMps1 = null;
      this.manMps2 = null;
      this.formEvrak = null;
      this.formMps1 = null;
      this.formMps2 = null;
      this.etiketIslemleriEvrak = null; // Etiket İşlemleri
      this.polivalansEvrak = null;
      this.polivalansMps1 = null;
      this.polivalansMps2 = null;
      this.enjeksiyonHammaddeDuzeltEvrak = null;
    },
    async getJobList() {
      if (this.EVRAK.TEZGAH == "") {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Tezgah Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      this.selectTezgah = this.EVRAK;
      this.activeTabIndex = 1;
    },
    async getMalTransfer() {
      if (this.EVRAK.TEZGAH == "") {
        this.$vs.notify({
          title: "Uyarı..",
          text: "Tezgah Boş Olamaz...!",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.malEvrak = this.EVRAK;
      this.malMps1 = this.MPS1;
      this.malMps2 = this.MPS2;
      this.activeTabIndex = 2;
    },
    polivalansAc() {
      this.butonlarPopup = false;
      this.polivalansEvrak = this.EVRAK;
      this.polivalansMps1 = this.MPS1;
      this.polivalansMps2 = this.MPS2;
      // Polivalans tab index'ini bul (7. tab olacak - 0'dan başlıyor)
      this.activeTabIndex = 7;
    },
    getEnjeksiyonMps() {
      // Önce MPS1 doluysa onu, değilse MPS2'yi döndür
      if (this.MPS1 && this.MPS1.MPSNO && this.MPS1.MPSNO !== "") {
        return this.MPS1;
      }
      if (this.MPS2 && this.MPS2.MPSNO && this.MPS2.MPSNO !== "") {
        return this.MPS2;
      }
      return null;
    },
    enjeksiyonHammaddeDuzeltAc() {
      if (!this.EVRAK.TEZGAH.startsWith("EN")) {
        this.$vs.dialog({
          title: "Uyarı",
          text: `${this.EVRAK.TEZGAH} tezgahı için bu özellik çalışmıyor.`,
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }
      // İş aktif mi kontrol et
      if (!this.EVRAK || !this.EVRAK.TEZGAH || this.EVRAK.TEZGAH === "") {
        this.$vs.notify({
          title: "Uyarı",
          text: "İş aktif değil. Lütfen önce bir tezgah seçiniz.",
          color: "warning",
          position: "top-center",
        });
        this.butonlarPopup = false;
        return;
      }
      if (this.EVRAK.VRDDEVAM != "1") {
        this.$vs.dialog({
          title: "Uyarı",
          text: "İş aktif değil.",
          color: "warning",
          acceptText: "Tamam",
        });
        this.butonlarPopup = false;
        return;
      }
      if (this.urtAdmin == 0 && this.admin == 0) {
        this.$vs.dialog({
          title: "Uyarı",
          text: "Bu özellik sadece Admin ve URT Admin'ler için çalışır.",
          color: "warning",
          acceptText: "Tamam",
        });
        return;
      }

      this.butonlarPopup = false;
      this.enjeksiyonHammaddeDuzeltEvrak = this.EVRAK;
      // Enjeksiyon Hammadde Düzelt tab index'ini bul (8. tab olacak - 0'dan başlıyor)
      this.activeTabIndex = 8;
    },
  },
};
</script>
<style>
/* Tüm sekme başlıklarını devre dışı bırakır Tablar arası gezinme iptal*/
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
.big-text {
  font-size: 1.6rem;
  font-weight: bold;
}
</style>
