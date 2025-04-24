<template>
  <div class="w-full">
    <div class="vx-row mt-2 mb-6">
      <div class="vx-col w-full lg:w-2/12">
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
        <div class="vx-row mt-6">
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
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <label for="">Tarih</label>
            <DxDateBox
              placeholder="Tarih"
              :value="bugun"
              type="date"
              v-model="info.tarih"
              :format="kriterDateFormat"
            />
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <label for="">Saat</label>
            <DxDateBox
              placeholder="Saat"
              :value="bugun"
              type="time"
              v-model="info.saat"
              :format="kriterDateFormat"
              :interval="1"
            />
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-2/12">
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
              @click="hammaddeKodlariAl()"
            >
              BOM'DAN HAMMADDE KODLARINI AL
            </vs-button>
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row mt-1">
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
        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <h5 for="">Açıklama</h5>
            <vs-textarea class="w-full" size="large" v-model="Aciklama" />
          </div>
        </div>
      </div>
    </div>
    <div class="vx-row mt-1">
      <div class="vx-col w-full lg:w-10/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h4 class="text-center mb-3" style="color: red">
              {{ tableModel.ExtAd1 || "." }}
            </h4>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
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
              color="success"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              size="large"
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
              size="large"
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
              size="large"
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
              size="large"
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
        tarih: "",
        saat: "",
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
    };
  },

  async created() {
    this.getData();
    var admKontrol = await this.adminKontrol();

    if (admKontrol.length > 0) {
      if (admKontrol[0].ISADMIN == true || admKontrol[0].ISURTADMIN == true) {
        this.isAdmin = false; // eğer ikisinden biri admin ise burayı kapatıyorum..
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
    async sayacDegeriGetir() {
      console.log("Sayaç Değeri Getir");
    },
    async teorikFarkEkle() {
      console.log("teorikFarkEkle");
    },
    async hammaddeKodlariAl() {
      console.log("hammaddeKodlariAl");
    },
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
                  this.plakaPopup = false;
                  this.$vs.notify({
                    color: "success",
                    title: "Başarılı..",
                    text: "Deneme Üretim Başarılı..",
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
