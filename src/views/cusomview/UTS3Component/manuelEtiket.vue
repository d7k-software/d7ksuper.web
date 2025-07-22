<template>
  <div class="w-full">
    <div class="vx-row mt-1">
      <div class="vx-col w-full lg:w-10/12">
        <div class="vx-row mt-2 mb-6">
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mt-6">
              <div class="vx-col w-full">
                <vs-button
                  color="success"
                  class="w-full flex items-center justify-center text-center mt-2"
                  @click="sayacDegeriGetir()"
                >
                  SAYAÇ DEĞERİ GETİR
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row">
              <div class="vx-col w-full">
                <label for="">Tarih</label>
                <DxDateBox
                  placeholder="Tarih"
                  type="date"
                  v-model="info.tarih"
                  :format="kriterDateFormat"
                />
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <label for="">Saat</label>
                <vs-input class="w-full" v-model="info.saat"> </vs-input>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row mt-6">
              <div class="vx-col w-full">
                <vs-button
                  color="warning"
                  class="w-full flex items-center justify-center text-center mt-1"
                  @click="denemePlaka()"
                >
                  DENEME PLAKASI ÜRETİMİ
                </vs-button>
              </div>
            </div>
            <div class="vx-row mt-6">
              <div class="vx-col w-full">
                <vs-button
                  color="danger"
                  class="w-full flex items-center justify-center text-center mt-1"
                  @click="bomdanHammaddeAl()"
                >
                  BOM'DAN HAMMADDE KODLARINI AL
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <div class="vx-row mt-0">
              <div class="vx-col w-full">
                <vs-input
                  label="Andon Mik."
                  style="color: red"
                  class="w-full"
                  type="number"
                  v-model="andonFireMik"
                >
                </vs-input>
              </div>
            </div>
            <div class="vx-row mt-5">
              <div class="vx-col w-full">
                <vs-button
                  color="danger"
                  class="w-full flex items-center justify-center text-center mt-1"
                  @click="andonaFireBildir()"
                >
                  ANDON' FİRE BİLDİR
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-1/12"></div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h4 class="text-center mb-3" style="color: red">
              {{ tableModel.ExtAd1 || "." }}
            </h4>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_11', 'HMAD_11')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.HM_11 || "." }} -
                  {{ tableModel.HMAD_11 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full p-0"
                      type="number"
                      v-model="tableModel.SYC_11"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_11"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_11"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_12', 'HMAD_12')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.HM_12 || "." }} -
                  {{ tableModel.HMAD_12 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_12"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_12"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_12"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_13', 'HMAD_13')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.HM_13 || "." }} -
                  {{ tableModel.HMAD_13 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_13"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_13"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_13"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_14', 'HMAD_14')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                >
                  {{ tableModel.HM_14 || "." }} -
                  {{ tableModel.HMAD_14 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_14"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_14"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_14"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-6">
              <div class="vx-col w-full text-center">
                <b-card>
                  <h3 style="color: red">
                    TOPLAM: <b> {{ tableModel.SayacTop1 | formatter }}</b>
                  </h3>
                </b-card>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <h4 class="text-center mb-3" style="color: red">
              {{ tableModel.ExtAd2 || "." }}
            </h4>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_21', 'HMAD_21')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_21 || "." }} -
                  {{ tableModel.HMAD_21 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_21"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_21"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_21"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_22', 'HMAD_22')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_22 || "." }} -
                  {{ tableModel.HMAD_22 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_22"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_22"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_22"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_23', 'HMAD_23')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_23 || "." }} -
                  {{ tableModel.HMAD_23 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_23"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_23"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_23"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_24', 'HMAD_24')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_24 || "." }} -
                  {{ tableModel.HMAD_24 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_24"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_24"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_24"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-6">
              <div class="vx-col w-full text-center">
                <b-card>
                  <h3 style="color: red">
                    TOPLAM: <b> {{ tableModel.SayacTop2 | formatter }}</b>
                  </h3>
                </b-card>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <h4 class="text-center mb-3" style="color: red">
              {{ tableModel.ExtAd3 || "." }}
            </h4>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_31', 'HMAD_31')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_31 || "." }} -
                  {{ tableModel.HMAD_31 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_31"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_31"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_31"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_32', 'HMAD_32')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_32 || "." }} -
                  {{ tableModel.HMAD_32 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_32"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_32"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_32"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_33', 'HMAD_33')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_33 || "." }} -
                  {{ tableModel.HMAD_33 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_33"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_33"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_33"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  :disabled="isAdmin"
                  @click="selectJob('HM_34', 'HMAD_34')"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.HM_34 || "." }} -
                  {{ tableModel.HMAD_34 || "." }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-4/12">
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYC_34"
                    />
                  </div>
                </div>
                <div class="vx-row mt-2">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full"
                      type="number"
                      v-model="tableModel.SYCE_34"
                    />
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <div class="vx-row mt-6">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-6">
                  <div class="vx-col w-full">
                    <vs-input
                      style="color: red"
                      :disabled="isAdmin"
                      class="w-full mt-4"
                      type="number"
                      v-model="tableModel.ORAN_34"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-6">
              <div class="vx-col w-full text-center">
                <b-card>
                  <h3 style="color: red">
                    TOPLAM: <b> {{ tableModel.SayacTop3 | formatter }}</b>
                  </h3>
                </b-card>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-1">
          <div class="vx-col w-full">
            <vs-button
              color="warning"
              class="w-full flex items-center justify-center text-center mt-1"
              @click="teorikFarkEkle()"
            >
              TEORİK FARK EKLE
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-6">
          <div class="vx-col w-full">
            <h5 for="">Üretim Mitarı</h5>
            <vs-input
              style="color: red"
              class="w-full"
              type="number"
              size="large"
              v-model="UretimMiktar"
            >
            </vs-input>
          </div>
        </div>
        <div class="vx-row mt-6">
          <div class="vx-col w-full">
            <h5 for="">Açıklama</h5>
            <vs-textarea class="w-full" size="large" v-model="Aciklama" />
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              @click="uretimYap()"
            >
              ÜRETİM YAP
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <vs-button
              color="danger"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              @click="hammaddeDuzelt()"
            >
              HAMMADDE DÜZELT
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <vs-button
              color="warning"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              @click="isBitisSayacSabitle()"
            >
              İŞ BİTİŞ SAYAÇ DEĞERİ <br />

              OLARAK SABİTLE
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <vs-button
              color="dark"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              @click="kullanimiHurdayaAt()"
            >
              KULLANIMI HURDAYA AT
            </vs-button>
          </div>
        </div>
      </div>
    </div>
    <vs-popup
      fullscreen
      class="holamundo"
      title="Ürün Seç"
      :active.sync="urunlerPopup"
    >
      <div class="vx-row">
        <div
          v-for="(urun, index) in urunler"
          :key="index"
          class="vx-col w-full lg:w-2/12"
        >
          <vs-button
            color="dark"
            class="w-full flex items-center justify-center text-center mb-4"
            style="height: 90px"
            size="large"
            @click="selectProduct(urun)"
          >
            {{ urun.KOD }} - {{ urun.AD }}
          </vs-button>
        </div>
      </div>
      <div class="vx-row">
        <div class="vx-col w-full">
          <vs-button
            color="success"
            class="w-full"
            style="height: 90px"
            size="large"
            @click="selectProduct('BOSALT')"
          >
            BOŞALT
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      fullscreen
      class="holamundo"
      title="Plaka"
      :active.sync="plakaPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <b-table
            :items="plakalar"
            bordered
            striped
            hover
            head-variant="dark"
            sticky-header="40vh"
          >
            <template #cell(MIKTAR)="data">
              <b-form-input
                type="number"
                min="0"
                :value="data.item.MIKTAR"
                @input="guncelleMiktar(data.index, $event)"
                style="max-width: 100px"
              />
            </template>
          </b-table>
        </div>
      </div>
      <hr />
      <div class="vx-row">
        <div
          v-for="(tezgah, index) in tezgahlar"
          :key="index"
          class="vx-col w-full lg:w-2/12"
        >
          <vs-button
            color="dark"
            class="w-full flex items-center justify-center text-center mb-4"
            style="height: 110px"
            size="large"
            @click="plakaUretimYap(tezgah)"
          >
            TZG: {{ tezgah.TZG }} <br />
            MPS: {{ tezgah.MPSNO }} <br />
            PLK: {{ tezgah.PLKOD }} <br />
            BAK: {{ tezgah.BAK }}
          </vs-button>
        </div>
      </div>
      <hr />
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            color="danger"
            class="w-full"
            size="large"
            @click="closeModal()"
          >
            İptal
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import moment from "moment";
import { BTabs, BTab } from "bootstrap-vue";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import DxDateBox from "devextreme-vue/date-box";
export default {
  props: {
    evrak: {
      type: Object,
      required: true,
    },
    mps1: {
      type: Object,
      required: true,
    },
    mps2: {
      type: Object,
      required: true,
    },
  },
  components: {
    BTabs,
    BTab,
    moment,
    Datepicker,
    DxDateBox,
  },
  data() {
    return {
      user: null,
      isAdmin: true,
      format: "dd/MM/yyyy",
      kriterDateFormat: { year: "4-digit", month: "narrow", day: "2-digit" },
      bugun: {
        year: new Date().getFullYear(),
        month: new Date().getMonth(),
        day: new Date().getDay(),
      },

      info: {
        tarih: new Date(),
        saat: moment(new Date()).format("HH:mm"),
      },
      languages: lang,
      urunlerPopup: false,
      urunler: [],
      secilenAlan: {
        kod: "",
        ad: "",
      },
      Aciklama: "",
      UretimMiktar: 0,
      tableModel: {
        SayacTop1: 0,
        ExtAd1: "",
        SayacTop2: 0,
        ExtAd2: "",
        SayacTop3: 0,
        ExtAd3: "",
        HM_11: "",
        HMAD_11: "",
        SYC_11: 0,
        SYCE_11: 0,
        ORAN_11: 0,
        HM_12: "",
        HMAD_12: "",
        SYC_12: 0,
        SYCE_12: 0,
        ORAN_12: 0,
        HM_13: "",
        HMAD_13: "",
        SYC_13: 0,
        SYCE_13: 0,
        ORAN_13: 0,
        HM_14: "",
        HMAD_14: "",
        SYC_14: 0,
        SYCE_14: 0,
        ORAN_14: 0,
        HM_21: "",
        HMAD_21: "",
        SYC_21: 0,
        SYCE_21: 0,
        ORAN_21: 0,
        HM_22: "",
        HMAD_22: "",
        SYC_22: 0,
        SYCE_22: 0,
        ORAN_22: 0,
        HM_23: "",
        HMAD_23: "",
        SYC_23: 0,
        SYCE_23: 0,
        ORAN_23: 0,
        HM_24: "",
        HMAD_24: "",
        SYC_24: 0,
        SYCE_24: 0,
        ORAN_24: 0,
        HM_31: "",
        HMAD_31: "",
        SYC_31: 0,
        SYCE_31: 0,
        ORAN_31: 0,
        HM_32: "",
        HMAD_32: "",
        SYC_32: 0,
        SYCE_32: 0,
        ORAN_32: 0,
        HM_33: "",
        HMAD_33: "",
        SYC_33: 0,
        SYCE_33: 0,
        ORAN_33: 0,
        HM_34: "",
        HMAD_34: "",
        SYC_34: 0,
        SYCE_34: 0,
        ORAN_34: 0,
      },
      //
      plakalar: [],
      selectedPlaka: null,
      plakaPopup: false,
      tezgahlar: [],
      selectedTezgah: null,

      //Andona fire
      andonFireMik: 0,
    };
  },

  async created() {
    this.getData();
    var admKontrol = await this.adminKontrol();

    if (admKontrol.length > 0) {
      if (admKontrol[0].ISADMIN == true || admKontrol[0].ISURTADMIN == true) {
        this.isAdmin = false; // eğer ikisinden biri admin ise burayı kapatıyorum.. disabled alanda oldugu icin ters çalışıyor
      }
    }
    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    async uretimYap() {
      if (this.UretimMiktar == "" || this.UretimMiktar == 0) {
        this.$vs.dialog({
          color: "warning",
          title: "Uyarı..",
          text: "Üretim Miktarı Boş Olamaz..",
          acceptText: "Tamam",
        });
        return;
      }
      if (this.Aciklama == "" || this.Aciklama.length < 10) {
        this.$vs.dialog({
          color: "warning",
          title: "Uyarı..",
          text: "Açıklama Boş Olamaz ve En Az 10 Karakterden Oluşmalı...",
          acceptText: "Tamam",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Üretim`,
        text: "Üretim Yapmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();

          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            ACIKLAMA: this.Aciklama,
            TEZGAH: this.evrak.TEZGAH,
            MIKTAR: this.UretimMiktar,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaUrtYap",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "Üretim Başarılı..",
                });
                this.$emit("some-event");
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
    async andonaFireBildir() {
      if (this.andonFireMik == 0 || this.andonFireMik == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "ANDON Fire Miktar Boş Olamaz..",
          position: "top-center",
          time: 3000,
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: `ANDON Fire`,
        text: "ANDON Fire Bildirimi Yapmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.evrak.TEZGAH,
            MIKTAR: this.andonFireMik,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaAndonFireBildir",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "Fire Bildirimi Başarılı..",
                  position: "top-center",
                });

                this.$emit("some-event");
                //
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
    async sayacDegeriGetir() {
      if (this.info.tarih == "" || this.info.tarih == null) {
        this.info.tarih = moment(new Date()).format("YYYY/MM/DD");
      } else {
        this.info.tarih = moment(this.info.tarih).format("YYYY/MM/DD");
      }
      if (this.info.saat == "" || this.info.saat == null) {
        this.info.saat = moment(new Date()).format("HH:mm");
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Sayaç Değeri`,
        text: "Sayaç Değerlerini Getirmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
            TARIH: this.info.tarih,
            SAAT: this.info.saat,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaExtSayacGetir",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();

                this.tableModel.SYC_11 = response.data.SYC_11;
                this.tableModel.SYC_12 = response.data.SYC_12;
                this.tableModel.SYC_13 = response.data.SYC_13;
                this.tableModel.SYC_14 = response.data.SYC_14;
                this.tableModel.SYC_21 = response.data.SYC_21;
                this.tableModel.SYC_22 = response.data.SYC_22;
                this.tableModel.SYC_23 = response.data.SYC_23;
                this.tableModel.SYC_24 = response.data.SYC_24;
                this.tableModel.SYC_31 = response.data.SYC_31;
                this.tableModel.SYC_32 = response.data.SYC_32;
                this.tableModel.SYC_33 = response.data.SYC_33;
                this.tableModel.SYC_34 = response.data.SYC_34;
                //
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
    async teorikFarkEkle() {
      if (this.UretimMiktar == 0 || this.UretimMiktar == null) {
        this.$vs.notify({
          color: "danger",
          title: "Hata..",
          text: "Üretim Miktar Boş Olamaz..",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: `Teorik Fark`,
        text: "Teorik Fark Eklemek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
            MIKTAR: this.UretimMiktar,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaTeorikFarkEkle",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                //
                this.tableModel.SYCE_11 = response.data.SYCE_11;
                this.tableModel.SYCE_12 = response.data.SYCE_12;
                this.tableModel.SYCE_13 = response.data.SYCE_13;
                this.tableModel.SYCE_14 = response.data.SYCE_14;
                this.tableModel.SYCE_21 = response.data.SYCE_21;
                this.tableModel.SYCE_22 = response.data.SYCE_22;
                this.tableModel.SYCE_23 = response.data.SYCE_23;
                this.tableModel.SYCE_24 = response.data.SYCE_24;
                this.tableModel.SYCE_31 = response.data.SYCE_31;
                this.tableModel.SYCE_32 = response.data.SYCE_32;
                this.tableModel.SYCE_33 = response.data.SYCE_33;
                this.tableModel.SYCE_34 = response.data.SYCE_34;
                //
                this.tableModel.SYC_11 = response.data.SYC_11;
                this.tableModel.SYC_12 = response.data.SYC_12;
                this.tableModel.SYC_13 = response.data.SYC_13;
                this.tableModel.SYC_14 = response.data.SYC_14;
                this.tableModel.SYC_21 = response.data.SYC_21;
                this.tableModel.SYC_22 = response.data.SYC_22;
                this.tableModel.SYC_23 = response.data.SYC_23;
                this.tableModel.SYC_24 = response.data.SYC_24;
                this.tableModel.SYC_31 = response.data.SYC_31;
                this.tableModel.SYC_32 = response.data.SYC_32;
                this.tableModel.SYC_33 = response.data.SYC_33;
                this.tableModel.SYC_34 = response.data.SYC_34;
                //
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
    async kullanimiHurdayaAt() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: `Hurda`,
        text: "Kullanımları Hurdaya Atmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaExtHmHurdayaAt",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                //
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "Hurdaya Atma Başarılı..",
                  position: "top-center",
                });

                this.$emit("some-event");
                //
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
    async hammaddeDuzelt() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: `Hammadde Değişikliği`,
        text: "Hammadde Değişikliği Yapmak İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaHmKodDuzelt",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                //
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "Hammadde Değişimi Başarılı..",
                  position: "top-center",
                });

                this.$emit("some-event");
                //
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
    async isBitisSayacSabitle() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: `Sayaç Değeri`,
        text: "Sayaç Değerlerini Sabitlemek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Uts3PlakaIsBitisSayacAta",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                //
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı..",
                  text: "İş Bitiş Sayaç Değeri Sabitlendi",
                  position: "top-center",
                });

                this.$emit("some-event");
                //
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
    async bomdanHammaddeAl() {
      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: `BOM Hammaddeleri`,
        text: "BOM Hammaddeleri Getirmek İstediğinizden Emin misiniz ?",
        acceptText: "Evet",
        cancelText: "İptal",
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            JSONMODEL: JSON.stringify(this.tableModel),
            TEZGAH: this.evrak.TEZGAH,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "Ext3PlakaBomHmGetir",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.loading.close();
                //

                this.tableModel.ORAN_11 = "";
                this.tableModel.ORAN_12 = "";
                this.tableModel.ORAN_13 = "";
                this.tableModel.ORAN_14 = "";
                this.tableModel.ORAN_21 = "";
                this.tableModel.ORAN_22 = "";
                this.tableModel.ORAN_23 = "";
                this.tableModel.ORAN_24 = "";
                this.tableModel.ORAN_31 = "";
                this.tableModel.ORAN_32 = "";
                this.tableModel.ORAN_33 = "";
                this.tableModel.ORAN_34 = "";

                this.tableModel.HMAD_11 = "";
                this.tableModel.HMAD_12 = "";
                this.tableModel.HMAD_13 = "";
                this.tableModel.HMAD_14 = "";
                this.tableModel.HMAD_21 = "";
                this.tableModel.HMAD_22 = "";
                this.tableModel.HMAD_23 = "";
                this.tableModel.HMAD_24 = "";
                this.tableModel.HMAD_31 = "";
                this.tableModel.HMAD_32 = "";
                this.tableModel.HMAD_33 = "";
                this.tableModel.HMAD_34 = "";

                this.tableModel.HM_11 = "";
                this.tableModel.HM_12 = "";
                this.tableModel.HM_13 = "";
                this.tableModel.HM_14 = "";
                this.tableModel.HM_21 = "";
                this.tableModel.HM_22 = "";
                this.tableModel.HM_23 = "";
                this.tableModel.HM_24 = "";
                this.tableModel.HM_31 = "";
                this.tableModel.HM_32 = "";
                this.tableModel.HM_33 = "";
                this.tableModel.HM_34 = "";
                //
                this.tableModel.ORAN_11 = response.data.ORAN_11;
                this.tableModel.ORAN_12 = response.data.ORAN_12;
                this.tableModel.ORAN_13 = response.data.ORAN_13;
                this.tableModel.ORAN_14 = response.data.ORAN_14;
                this.tableModel.ORAN_21 = response.data.ORAN_21;
                this.tableModel.ORAN_22 = response.data.ORAN_22;
                this.tableModel.ORAN_23 = response.data.ORAN_23;
                this.tableModel.ORAN_24 = response.data.ORAN_24;
                this.tableModel.ORAN_31 = response.data.ORAN_31;
                this.tableModel.ORAN_32 = response.data.ORAN_32;
                this.tableModel.ORAN_33 = response.data.ORAN_33;
                this.tableModel.ORAN_34 = response.data.ORAN_34;

                this.tableModel.HMAD_11 = response.data.HMAD_11;
                this.tableModel.HMAD_12 = response.data.HMAD_12;
                this.tableModel.HMAD_13 = response.data.HMAD_13;
                this.tableModel.HMAD_14 = response.data.HMAD_14;
                this.tableModel.HMAD_21 = response.data.HMAD_21;
                this.tableModel.HMAD_22 = response.data.HMAD_22;
                this.tableModel.HMAD_23 = response.data.HMAD_23;
                this.tableModel.HMAD_24 = response.data.HMAD_24;
                this.tableModel.HMAD_31 = response.data.HMAD_31;
                this.tableModel.HMAD_32 = response.data.HMAD_32;
                this.tableModel.HMAD_33 = response.data.HMAD_33;
                this.tableModel.HMAD_34 = response.data.HMAD_34;

                this.tableModel.HM_11 = response.data.HM_11;
                this.tableModel.HM_12 = response.data.HM_12;
                this.tableModel.HM_13 = response.data.HM_13;
                this.tableModel.HM_14 = response.data.HM_14;
                this.tableModel.HM_21 = response.data.HM_21;
                this.tableModel.HM_22 = response.data.HM_22;
                this.tableModel.HM_23 = response.data.HM_23;
                this.tableModel.HM_24 = response.data.HM_24;
                this.tableModel.HM_31 = response.data.HM_31;
                this.tableModel.HM_32 = response.data.HM_32;
                this.tableModel.HM_33 = response.data.HM_33;
                this.tableModel.HM_34 = response.data.HM_34;
                //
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
    //
    async plakaUretimYap(tezgah) {
      if (tezgah == null) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Tezgah Seçiniz...",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (tezgah.BAK < 3) {
        this.$vs.notify({
          title: "Hata",
          text: "Bakiye 3 ten Küçük Olamaz....",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var plaka = this.plakalar.filter((s) => s.MIKTAR > 0);
      if (plaka.length == 0) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Miktar Girişi Yapınız...",
          color: "danger",
          position: "top-center",
        });
        return;
      } else {
        plaka = plaka[0];
        if (plaka.KOD != tezgah.PLKOD) {
          this.$vs.notify({
            title: "Hata",
            text: "Seçilen Plaka Kodları Farklı Olamaz...",
            color: "danger",
            position: "top-center",
          });
          return;
        }
        // Burada artık kontrollerden geçtim.. İşlem yapacağım
        this.$vs.dialog({
          type: "confirm",
          color: "success",
          title: `Deneme Üretim`,
          text: "Deneme Üretimi Yapmak İstediğinizden Emin misiniz ?",
          acceptText: "Evet",
          cancelText: "İptal",
          accept: async () => {
            this.plakaPopup = false;
            this.$vs.loading();

            var jsonmodel = {
              JSONMODEL: JSON.stringify(this.tableModel),
              TEZGAH: this.evrak.TEZGAH,
              MIKTAR: plaka.MIKTAR,
              DNPLKOD: plaka.KOD,
              SECILEN_TEZGAH: tezgah.TZG,
            };
            var jsonconvert = JSON.stringify(jsonmodel);
            var request = {
              FunctionName: "d7kRun",
              MacroName: "D7KSUP007",
              JsonParams: jsonconvert,
              MacroKey: "Uts3DenemePlakaUrtYap",
            };
            await this.$http
              .post("Com/RunMacroWithAuth", request)
              .then(async (response0) => {
                var response = JSON.parse(response0.data.data);
                if (response.result == true) {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    color: "success",
                    title: "Başarılı..",
                    text: "Deneme Üretim Başarılı..",
                    position: "top-center",
                  });

                  this.$emit("some-event");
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
    async denemePlaka() {
      var listPlaka = await this.plakalariGetir();
      this.plakalar = listPlaka;

      var tezgahList = await this.tezhahlariGetir();
      this.tezgahlar = tezgahList;

      if (tezgahList == null || listPlaka == null) {
        return;
      }
      this.plakaPopup = true;
    },
    guncelleMiktar(index, yeniDeger) {
      yeniDeger = parseFloat(yeniDeger);
      if (isNaN(yeniDeger)) yeniDeger = 0;

      if (yeniDeger > 0) {
        this.plakalar = this.plakalar.map((item, i) => ({
          ...item,
          MIKTAR: i === index ? yeniDeger : 0,
        }));
      } else {
        this.plakalar[index].MIKTAR = 0;
      }
    },

    /// Bu işlem çoklu buton dinamik olarak gelen kod ve adı alıyor ve o hangisi seçildi onu bulabiliyorum.
    async selectJob(kod, ad) {
      this.$vs.loading();
      this.secilenAlan.kod = kod;
      this.secilenAlan.ad = ad;
      this.kriterler1 = {
        metin1: this.evrak.TEZGAH,
        queryKey: "Uts3GetHmList",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.urunler = satirlar;
            this.urunlerPopup = true;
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
    async selectProduct(product) {
      if (product == "BOSALT") {
        // Seçilen alan boşaltılacak...

        this.tableModel[this.secilenAlan.kod] = "";
        this.tableModel[this.secilenAlan.ad] = "";
        this.urunlerPopup = false;
      } else {
        this.tableModel[this.secilenAlan.kod] = product.KOD;
        this.tableModel[this.secilenAlan.ad] = product.AD;
        this.urunlerPopup = false;
      }
    },
    async plakalariGetir() {
      try {
        this.kriterler1 = {
          queryKey: "Uts3DenemePlakaList",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var sorguSonucu = JSON.parse(response.data.data.dataJson);
        return sorguSonucu;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Uts3DenemePlakaList, Sorgu Hatalı...",
          color: "danger",
          position: "top-center",
          time: 3000,
        });
        return null;
      }
    },
    async tezhahlariGetir() {
      try {
        this.kriterler1 = {
          queryKey: "Uts3DenemePlakaTzgList",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        var sorguSonucu = JSON.parse(response.data.data.dataJson);
        return sorguSonucu;
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "Uts3DenemePlakaTzgList2, Sorgu Hatalı...",
          color: "danger",
          position: "top-center",
          time: 3000,
        });
        return null;
      }
    },

    ///
    async getData() {
      this.$vs.loading();
      var jsonmodel = {
        TEZGAH: this.evrak && this.evrak.TEZGAH ? this.evrak.TEZGAH : "",
      };
      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts3GetDozajlamaVerisi",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.loading.close();

            this.tableModel = { ...response.data };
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

    //
    async closeModal() {
      this.plakaPopup = false;
    },
  },
};
</script>

<style></style>
