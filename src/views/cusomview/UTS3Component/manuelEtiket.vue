<template>
  <div class="w-full">
    <div class="vx-row mt-2 mb-6">
      <div class="vx-col w-full lg:w-2/12">
        <h4 for="">Üretim Mitarı</h4>
        <vs-input
          style="color: red"
          :disabled="isAdmin"
          class="w-full"
          type="number"
          size="large"
          v-model="uretimMiktari"
        >
        </vs-input>
      </div>
      <div class="vx-col w-full lg:w-7/12"></div>
      <div class="vx-col w-full lg:w-3/12"></div>
    </div>
    <div class="vx-row mt-5">
      <div class="vx-col w-full lg:w-10/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h4 class="text-center mb-3" style="color: red">
              {{ tableModel.ExtAd1 || "." }}
            </h4>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod11, tableModel.Ad11)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.Kod11 || "." }} -
                  {{ tableModel.Ad11 || "." }}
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
                      v-model="tableModel.Sayac11"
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
                      v-model="tableModel.SayacE11"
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
                      v-model="tableModel.Oran11"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod12, tableModel.Ad12)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.Kod12 || "." }} -
                  {{ tableModel.Ad12 || "." }}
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
                      v-model="tableModel.Sayac12"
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
                      v-model="tableModel.SayacE12"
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
                      v-model="tableModel.Oran12"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod13, tableModel.Ad13)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                  >{{ tableModel.Kod13 || "." }} -
                  {{ tableModel.Ad13 || "." }}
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
                      v-model="tableModel.Sayac13"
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
                      v-model="tableModel.SayacE13"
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
                      v-model="tableModel.Oran13"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod14, tableModel.Ad13)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2 p-0"
                  style="height: 90px"
                >
                  {{ tableModel.Kod14 || "." }} -
                  {{ tableModel.Ad13 || "." }}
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
                      v-model="tableModel.Sayac14"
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
                      v-model="tableModel.SayacE14"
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
                      v-model="tableModel.Oran14"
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
                  @click="selectJob(tableModel.Kod21, tableModel.Ad21)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod21 || "." }} -
                  {{ tableModel.Ad21 || "." }}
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
                      v-model="tableModel.Sayac21"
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
                      v-model="tableModel.SayacE21"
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
                      v-model="tableModel.Oran21"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod22, tableModel.Ad22)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod22 || "." }} -
                  {{ tableModel.Ad22 || "." }}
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
                      v-model="tableModel.Sayac22"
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
                      v-model="tableModel.SayacE22"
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
                      v-model="tableModel.Oran22"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod23, tableModel.Ad23)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                >
                  {{ tableModel.Kod23 || "." }} -
                  {{ tableModel.Ad23 || "." }}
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
                      v-model="tableModel.Sayac23"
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
                      v-model="tableModel.SayacE23"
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
                      v-model="tableModel.Oran23"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod24, tableModel.Ad24)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod24 || "." }} -
                  {{ tableModel.Ad24 || "." }}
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
                      v-model="tableModel.Sayac24"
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
                      v-model="tableModel.SayacE24"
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
                      v-model="tableModel.Oran24"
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
                  @click="selectJob(tableModel.Kod31, tableModel.Ad31)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod31 || "." }} -
                  {{ tableModel.Ad31 || "." }}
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
                      v-model="tableModel.Sayac31"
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
                      v-model="tableModel.SayacE31"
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
                      v-model="tableModel.Oran31"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod32, tableModel.Ad32)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod32 || "." }} -
                  {{ tableModel.Ad32 || "." }}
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
                      v-model="tableModel.Sayac32"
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
                      v-model="tableModel.SayacE32"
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
                      v-model="tableModel.Oran32"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod33, tableModel.Ad33)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod33 || "." }} -
                  {{ tableModel.Ad33 || "." }}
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
                      v-model="tableModel.Sayac33"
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
                      v-model="tableModel.SayacE33"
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
                      v-model="tableModel.Oran33"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-1">
              <div class="vx-col w-full lg:w-5/12">
                <vs-button
                  @click="selectJob(tableModel.Kod34, tableModel.Ad34)"
                  color="dark"
                  class="w-full flex items-center justify-center text-center mt-2"
                  style="height: 90px"
                  >{{ tableModel.Kod34 || "." }} -
                  {{ tableModel.Ad34 || "." }}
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
                      v-model="tableModel.Sayac34"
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
                      v-model="tableModel.SayacE34"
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
                      v-model="tableModel.Oran34"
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
        <div class="vx-row" style="margin-top: 90px">
          <div class="vx-col w-full">
            <vs-button
              color="success"
              class="w-full flex items-center justify-center text-center"
              style="height: 80px"
              size="large"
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
  </div>
</template>

<script>
import moment from "moment";
import { BTabs, BTab } from "bootstrap-vue";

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
  },
  data() {
    return {
      user: null,
      isAdmin: true,
      uretimMiktari: 0,
      tableModel: {
        SayacTop1: 0,
        ExtAd1: "",
        SayacTop2: 0,
        ExtAd2: "",
        SayacTop3: 0,
        ExtAd3: "",
        Kod11: "",
        Ad11: "",
        Sayac11: 0,
        SayacE11: 0,
        Oran11: 0,
        Kod12: "",
        Ad12: "",
        Sayac12: 0,
        SayacE12: 0,
        Oran12: 0,
        Kod13: "",
        Ad13: "",
        Sayac13: 0,
        SayacE13: 0,
        Oran13: 0,
        Kod14: "",
        Ad14: "",
        Sayac14: 0,
        SayacE14: 0,
        Oran14: 0,
        Kod21: "",
        Ad21: "",
        Sayac21: 0,
        SayacE21: 0,
        Oran21: 0,
        Kod22: "",
        Ad22: "",
        Sayac22: 0,
        SayacE22: 0,
        Oran22: 0,
        Kod23: "",
        Ad23: "",
        Sayac23: 0,
        SayacE23: 0,
        Oran23: 0,
        Kod24: "",
        Ad24: "",
        Sayac24: 0,
        SayacE24: 0,
        Oran24: 0,
        Kod31: "",
        Ad31: "",
        Sayac31: 0,
        SayacE31: 0,
        Oran31: 0,
        Kod32: "",
        Ad32: "",
        Sayac32: 0,
        SayacE32: 0,
        Oran32: 0,
        Kod33: "",
        Ad33: "",
        Sayac33: 0,
        SayacE33: 0,
        Oran33: 0,
        Kod34: "",
        Ad34: "",
        Sayac34: 0,
        SayacE34: 0,
        Oran34: 0,
      },
    };
  },

  created() {
    this.getData();

    this.user = JSON.parse(localStorage.getItem("UserData"));
  },
  methods: {
    async selectJob(kod, ad) {
      console.log(kod, ad);
    },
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
            this.tableModel = response.data;
            console.log(this.tableModel);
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
  },
};
</script>

<style></style>
