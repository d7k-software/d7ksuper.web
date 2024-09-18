<template>
  <div id="div-with-loading" class="vs-con-loading__container h-2/3">
    <div class="flex w-full justify-center mb-8">
      <h2 class="text-primary">
        {{
          getType == "section"
            ? "Bölümler"
            : getType == "stand"
            ? "Tezgahlar"
            : getType == "plc"
            ? "Tezgah Detayları"
            : getType == "stop"
            ? "Duruşları Düzenle"
            : getType == "productionMove"
            ? "Ürün Hareketleri"
            : ""
        }}
      </h2>
      <div
        style="
          border-radius: 20px;
          color: white;
          position: absolute;
          left: 0px;
          background-color: #000000;
          user-select: none;
        "
        class="flex justify-center cursor-pointer"
        v-if="getSection && getStand.length > 1"
        @click="getBack"
      >
        <feather-icon
          icon="SkipBackIcon"
          class="p-3 inline-flex rounded-full align-self-end text-success"
        ></feather-icon>
        <div class="flex items-center py-2 px-4">
          {{
            getType == "section"
              ? "Bölümler"
              : getType == "stand"
              ? "Bölümler"
              : getType == "plc"
              ? "Tezgahlar"
              : getType == "stop" || getType == "productionMove"
              ? "Tezgah Detayları"
              : ""
          }}
        </div>
      </div>
    </div>
    <TransitionGroup name="list">
      <!-- Bölümler -->
      <div
        class="vx-row justify-center p-5"
        v-if="
          getSection &&
          getStand.length < 1 &&
          getType !== 'plc' &&
          getType !== 'stop'
        "
        :key="'section'"
      >
        <div
          class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base"
          v-for="(section, index) in getSection"
          :key="index"
          @click="selectSection(section)"
        >
          <!-- <statistics-card-line
          class="cursor-pointer onCard"
          :icon="getIcon(section).icon"
          :statistic="generateRandomValue() | k_formatter"
          :statisticTitle="section"
          :chartData="generateIncreasingArray()"
          :color="getIcon(section).color"
          type="area"
        /> -->
          <div
            class="items-center justify-center text-center px-2 py-8 onCard cursor-pointer text-primary flex"
            :style="{
              minHeight: '150px',
              boxShadow: '0px 0px 5px 1px #88888887',
              borderRadius: '10px',
              transition: 'all ease 0.3s',
              fontWeight: 'bolder',
              position: 'relative',
            }"
          >
            <div
              :style="{
                display: 'flex',
                position: 'absolute',
                top: '5px',
                right: '5px',
                backgroundColor: isOnline(section) ? '#0aff0a8f' : '#ffbaba9e',
                borderRadius: '20px',
                padding: '3px 15px',
                alignItems: 'center',
                columnGap: '9px',
              }"
            >
              <span
                :style="{
                  color: isOnline(section)
                    ? '#18a818 !important'
                    : 'red !important',
                }"
                v-if="!isOnline(section)"
              >
                Sinyal Yok
              </span>
              <feather-icon
                :icon="isOnline(section) ? 'WifiIcon' : 'WifiOffIcon'"
                :style="{
                  width: '15px',
                  height: '15px',
                  color: isOnline(section) ? 'rgb(18 84 18)' : 'red',
                }"
              />
            </div>
            {{ section.BOLUM }}
          </div>
        </div>
      </div>
      <!-- Bölümler -->

      <!-- Tezgahlar -->
      <div
        class="vx-row justify-center px-5 gap-4"
        v-if="
          getStand.length > 0 &&
          getType !== 'plc' &&
          getType !== 'stop' &&
          getType !== 'productionMove'
        "
        :key="'stand'"
      >
        <div
          class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base items-center justify-center onCard cursor-pointer flex"
          v-for="(stand, index) in getStand"
          :key="index"
          @click="selectStand(stand)"
          :style="{
            minHeight: '250px',
            boxShadow: '0px 0px 5px 1px #88888887',
            borderRadius: '10px',
            transition: 'all ease 0.3s',
            position: 'relative',
          }"
        >
          <div>
            <table>
              <tr>
                <td
                  class="text-center font-bold mb-1"
                  style="color: black; font-size: 20px"
                >
                  {{ stand.TEZGAH_KOD }}
                </td>
              </tr>
              <tr>
                <td class="text-primary">{{ stand.TEZGAH_AD }}</td>
              </tr>
            </table>
          </div>
          <!-- <statistics-card-line
            class="cursor-pointer onCard"
            :statistic="generateRandomValue() | k_formatter"
            :statisticTitle="stand.TEZGAH_AD"
            :chartData="generateIncreasingArray()"
            type="area"
            :color="'primary'"
          /> -->
        </div>
      </div>
      <!-- Tezgahlar -->

      <!-- Tezgah Detayları -->
      <div class="flex w-full flex-col" v-if="getType == 'plc'" :key="'plc'">
        <!-- Tezgah İçeriği -->
        <!-- <div class="flex w-6/12 flex-col">
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span
                  style="min-width: 150px"
                  class="flex items-start cursor-pointer"
                  @click="BarcodeRead()"
                  >Barkod Okutma
                  <feather-icon icon="CameraIcon" svgClasses="w-5 h-5 ml-1" />
                </span>
              </div>
            </template>


            <vs-input
              placeholder="Barkod"
              v-model="barcodeCode"
              icon-no-border
              class="w-full"
            />
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">Tezgah</span>
              </div>
            </template>

            <vs-input disabled :value="getSelectedStand" />
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">Çevrim Süresi</span>
              </div>
            </template>
            <div class="flex">
              <vs-input
                disabled
                type="number"
                min="0"
                v-model="cycleTime"
                class="w-full"
              />

              <vs-button
                color="primary"
                type="filled"
                icon-pack="feather"
                icon="icon-upload"
                @click="openCycleTime()"
                >Güncelle</vs-button
              >
            </div>
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">İş Emri Miktarı</span>
              </div>
            </template>
            <div class="flex">
              <vs-input
                disabled
                type="number"
                min="0"
                v-model="productionQuantity"
              />
              <vs-button
                color="primary"
                type="filled"
                icon-pack="feather"
                icon="icon-upload"
                @click="openProductionQuantity()"
                >Güncelle</vs-button
              >
            </div>
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">Ürün Adı</span>
              </div>
            </template>

            <vs-input disabled v-model="productName" />
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">Mps</span>
              </div>
            </template>
            <vs-input v-model="getSelectedBarcode" disabled></vs-input>
          </vx-input-group>
          <vx-input-group class="mb-base">
            <template slot="prepend">
              <div class="prepend-text bg-primary">
                <span style="min-width: 150px">Ürün Kodu</span>
              </div>
            </template>

            <vs-input v-model="productCode" disabled />
          </vx-input-group>

        </div> -->
        <div class="flex flex-wrap justify-between gap-2">
          <!-- Ürün ve Barkod Bilgileri -->

          <!-- Tezgah Adı -->
          <div
            class="flex h-2/6 countContainer justify-around flex-col gap-y-4 text-left box-border"
          >
            <table class="detailTable">
              <colgroup>
                <col style="width: 30%" />
                <col style="width: auto" />
                <col style="width: 65%" />
              </colgroup>
              <tbody>
                <tr>
                  <td>TEZGAH ADI</td>
                  <td>:</td>
                  <td>{{ getSelectedStand }}</td>
                </tr>
                <tr>
                  <td>ÜRÜN ADI</td>
                  <td>:&nbsp;</td>
                  <td>{{ productName }}</td>
                </tr>
                <tr>
                  <td>ÜRÜN KODU</td>
                  <td>:&nbsp;</td>
                  <td>{{ productCode }}</td>
                </tr>
                <tr>
                  <td>MPS</td>
                  <td>:&nbsp;</td>
                  <td>{{ getSelectedBarcode }}</td>
                </tr>
                <tr>
                  <td>İŞ EMRİ MİKTARI</td>
                  <td>:&nbsp;</td>
                  <td>{{ productionQuantity }}</td>
                </tr>

                <tr>
                  <td>ÜRETİLEN MİKTAR</td>
                  <td>:&nbsp;</td>
                  <td>{{ getUnitsProduced }}</td>
                </tr>
                <tr>
                  <td>BAKİYE MİKTARI</td>
                  <td>:&nbsp;</td>
                  <td>{{ productionQuantity - getUnitsProduced }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Ürün ve Barkod Bilgileri -->

          <!-- Adet Sayacı -->
          <div class="flex justify-center h-2/6 countContainer box-border">
            <div
              class="flex flex-col items-center mb-8 w-full justify-center"
              style="min-width: 300px"
            >
              <div
                class="flex justify-center font-bold mb-5 text-3xl py-2"
                style="
                  width: 50%;
                  background: #333232;
                  border-radius: 5px;
                  color: white;
                  font-size: calc(1vw + 10px) !important;
                  text-shadow: 0 2px 10px #000000;
                "
              >
                <span> Adet </span>
              </div>
              <!-- <div ref="tick" class="tick w-full flex justify-center">
                <div data-repeat="true" aria-hidden="true">
                  <span data-view="flip"></span>
                </div>
              </div> -->
              <div
                class="w-full flex justify-center tick font-bold"
                style="
                  text-shadow: 0 2px 10px #000000;
                  letter-spacing: 1vw;
                  background: #333232;
                  border-radius: 5px;
                  color: white;
                "
              >
                {{ getUnitsProduced }}
              </div>
            </div>
          </div>
          <!-- Adet Sayacı -->
        </div>
        <div class="flex flex-row flex-wrap xw-full h-4/6">
          <!-- Kare İkonlar -->
          <div
            class="w-6/12 flex h-full flex-col mt-8 pt-2"
            style="flex: 1 1 50%; min-width: min-content"
          >
            <div
              class="h-1/2 flex cardSquare w-full flex-wrap gap-2 justify-center mb-2"
            >
              <div
                class="flex square h-full flex-col p-4 cursor-pointer"
                @click="barcodePopup = true"
              >
                <div
                  class="flex mt-4 text-center justify-center font-bold mb-2"
                  style="color: white"
                >
                  Barkod Okutma
                </div>
                <img
                  :src="scanBarcode"
                  class="object-contain w-full"
                  alt=""
                  style="filter: invert(100%); margin-top: 5px"
                />
              </div>
              <div
                class="flex square h-full flex-col p-4 cursor-pointer"
                @click="openCycleTime()"
              >
                <div
                  class="flex mt-4 text-center justify-center font-bold mb-2"
                  style="color: white"
                >
                  Çevrim Süresi
                </div>
                <img
                  :src="cycleTimer"
                  class="object-contain w-full"
                  alt=""
                  style="filter: invert(100%); margin-top: 5px"
                />
              </div>
              <div
                class="flex square h-full flex-col p-4 cursor-pointer"
                @click="openProductionQuantity()"
              >
                <div
                  class="flex mt-4 text-center justify-center font-bold mb-2"
                  style="color: white"
                >
                  İş Emri Miktarı
                </div>
                <img
                  :src="miktar"
                  class="object-contain w-full"
                  alt=""
                  style="filter: invert(100%); margin-top: 5px"
                />
              </div>
              <div
                class="flex square h-full flex-col p-4 cursor-pointer"
                @click="setType('stop')"
              >
                <div
                  class="flex mt-4 text-center justify-center font-bold mb-2"
                  style="color: white"
                >
                  Duruş Süresi Bildir
                </div>
                <img
                  :src="nedendurdu"
                  class="object-contain w-full"
                  alt=""
                  style="filter: invert(100%); margin-top: 5px"
                />
              </div>
              <div
                class="flex square h-full flex-col p-4 cursor-pointer"
                @click="setType('productionMove')"
              >
                <div
                  class="flex mt-4 text-center justify-center font-bold mb-2"
                  style="color: white"
                >
                  Üretim Hareketleri
                </div>
                <img
                  :src="uretimh"
                  class="object-contain w-full"
                  alt=""
                  style="filter: invert(100%); margin-top: 5px"
                />
              </div>
            </div>
            <div class="flex w-full">
              <div class="w-full last_time" style="background-color: #333232">
                Çevrim Süresi :
                <span class="font-bold">
                  {{ cycleTime }}
                </span>
              </div>
            </div>
            <div class="flex w-full">
              <div class="w-full last_time" style="background-color: #333232">
                Son Hareket Zamanı :
                <span class="font-bold">
                  {{ formatDate(getLastTime) }}
                </span>
              </div>
            </div>
          </div>
          <!-- Kare İkonlar -->

          <!-- Anlık Veriler -->
          <div
            class="flex w-6/12 flex-col"
            style="flex: 1 1 50%; min-width: min-content"
          >
            <div
              class="flex w-full p-2 items-center justify-center flex-col mb-8"
            >
              <!-- Time iconları -->
              <div class="flex gap-x-2" style="overflow: visible">
                <!-- Anlık Duruş Süresi -->
                <div class="flex w-1/4 mt-8 flex-col justify-start">
                  <div
                    class="mb-2 flex flex-col h-full justify-between p-2"
                    style="
                      background-color: #333232;
                      box-shadow: 0px 0px 11px 2px #888888;
                      border-radius: 15px;
                    "
                  >
                    <div
                      class="flex mt-5 text-center justify-center font-bold flex-col items-center"
                      style="color: white"
                    >
                      Anlık Duruş Süresi
                      <img
                        :src="durationSvg"
                        class="object-contain p-5 rounded-md w-4/5"
                        alt=""
                        style="filter: invert(100%)"
                      />
                    </div>

                    <div
                      class="flex flex-col w-full timeRow mb-4"
                      style="line-height: 1"
                    >
                      <div v-show="formatTime(momentaryStopTime).day">
                        {{ formatTime(momentaryStopTime).day }} GÜN
                      </div>
                      <div
                        :style="
                          formatTime(momentaryStopTime).first == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(momentaryStopTime).first }}
                      </div>
                      <div
                        :style="
                          formatTime(momentaryStopTime).first == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(momentaryStopTime).firstText }}
                      </div>
                      <div
                        :style="
                          formatTime(momentaryStopTime).first == '00' &&
                          formatTime(momentaryStopTime).second == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(momentaryStopTime).second }}
                      </div>
                      <div
                        :style="
                          formatTime(momentaryStopTime).first == '00' &&
                          formatTime(momentaryStopTime).second == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(momentaryStopTime).secondText }}
                      </div>
                      <div>{{ formatTime(momentaryStopTime).third }}</div>
                      <div>{{ formatTime(momentaryStopTime).thirdText }}</div>
                    </div>
                  </div>
                </div>
                <!-- Anlık Duruş Süresi -->
                <!-- Duruş Süresi -->
                <div class="flex w-1/4 mt-8 flex-col justify-start">
                  <div
                    class="mb-2 flex flex-col h-full justify-between p-2"
                    style="
                      background-color: #333232;
                      box-shadow: 0px 0px 11px 2px #888888;
                      border-radius: 15px;
                    "
                  >
                    <div
                      class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                      style="color: white"
                    >
                      Duruş Süresi
                      <img
                        :src="stopSvg"
                        class="object-contain p-5 rounded-md w-4/5"
                        alt=""
                        style="filter: invert(100%)"
                      />
                    </div>

                    <div
                      class="flex flex-col w-full timeRow mb-4"
                      style="line-height: 1"
                    >
                      <div v-show="formatTime(stopTime).day">
                        {{ formatTime(stopTime).day }} GÜN
                      </div>

                      <div
                        :style="
                          formatTime(stopTime).first == '00'
                            ? 'color: rgb(61, 59, 59);'
                            : ''
                        "
                      >
                        {{ formatTime(stopTime).first }}
                      </div>
                      <div
                        :style="
                          formatTime(stopTime).first == '00'
                            ? 'color: rgb(61, 59, 59);'
                            : ''
                        "
                      >
                        {{ formatTime(stopTime).firstText }}
                      </div>
                      <div
                        :style="
                          formatTime(stopTime).first == '00' &&
                          formatTime(stopTime).second == '00'
                            ? 'color: rgb(61, 59, 59);'
                            : ''
                        "
                      >
                        {{ formatTime(stopTime).second }}
                      </div>
                      <div
                        :style="
                          formatTime(stopTime).first == '00' &&
                          formatTime(stopTime).second == '00'
                            ? 'color: rgb(61, 59, 59);'
                            : ''
                        "
                      >
                        {{ formatTime(stopTime).secondText }}
                      </div>
                      <div>{{ formatTime(stopTime).third }}</div>
                      <div>{{ formatTime(stopTime).thirdText }}</div>
                    </div>
                  </div>
                </div>
                <!-- Duruş Süresi -->
                <!-- Toplam Üretim -->
                <div class="flex w-1/4 mt-8 flex-col justify-start">
                  <div
                    class="mb-2 flex flex-col h-full justify-between p-2"
                    style="
                      background-color: #333232;
                      box-shadow: 0px 0px 11px 2px #888888;
                      border-radius: 15px;
                    "
                  >
                    <div
                      class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                      style="color: white"
                    >
                      Üretim Süresi
                      <img
                        :src="totatProduct"
                        class="object-contain p-5 rounded-md w-4/5"
                        alt=""
                        style="filter: invert(100%)"
                      />
                    </div>

                    <div
                      class="flex flex-col w-full timeRow mb-4"
                      style="line-height: 1"
                    >
                      <div v-show="formatTime(totalCycleTime).day">
                        {{ formatTime(totalCycleTime).day }} GÜN
                      </div>
                      <div
                        :style="
                          formatTime(totalCycleTime).first == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(totalCycleTime).first }}
                      </div>
                      <div
                        :style="
                          formatTime(totalCycleTime).first == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(totalCycleTime).firstText }}
                      </div>
                      <div
                        :style="
                          formatTime(totalCycleTime).first == '00' &&
                          formatTime(totalCycleTime).second == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(totalCycleTime).second }}
                      </div>
                      <div
                        :style="
                          formatTime(totalCycleTime).first == '00' &&
                          formatTime(totalCycleTime).second == '00'
                            ? 'color: #3d3b3b;'
                            : ''
                        "
                      >
                        {{ formatTime(totalCycleTime).secondText }}
                      </div>
                      <div>{{ formatTime(totalCycleTime).third }}</div>
                      <div>{{ formatTime(totalCycleTime).thirdText }}</div>
                    </div>
                  </div>
                </div>
                <!-- Toplam Üretim -->
                <!-- Açık kapalı Statüsü -->
                <div class="flex w-1/4 mt-8 flex-col justify-between">
                  <div
                    class="mb-2 flex flex-col h-1/2 p-2"
                    style="
                      background-color: #333232;
                      box-shadow: 0px 0px 11px 2px #888888;
                      border-radius: 15px;
                    "
                  >
                    <div
                      class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                      style="color: white"
                    >
                      Tezgah Durumu
                      <img
                        :src="powerIcon"
                        class="object-contain p-5 rounded-md w-4/5"
                        alt=""
                        :class="{
                          open: plcStatus === 'U',
                          close: plcStatus !== 'U',
                        }"
                      />
                    </div>
                  </div>
                  <div
                    class="mb-2 flex flex-col h-1/2 justify-between p-2"
                    style="
                      background-color: #333232;
                      box-shadow: 0px 0px 11px 2px #888888;
                      border-radius: 15px;
                    "
                  >
                    <div
                      class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                      style="color: white"
                    >
                      Anlık Çevrim Süresi
                      <img
                        :src="productLine"
                        class="object-contain p-5 rounded-md w-4/5"
                        alt=""
                        style="filter: invert(100%)"
                      />
                    </div>

                    <div
                      class="flex flex-col w-full timeRow2 mb-4"
                      style="line-height: 1"
                    >
                      <div>{{ formatTime(dynamicCycleTime).third }}</div>
                      <div>{{ formatTime(dynamicCycleTime).thirdText }}</div>
                    </div>
                  </div>
                </div>
                <!-- Açık kapalı Statüsü -->
              </div>
              <!-- Time iconları -->
              <!-- <div
                v-for="(back, index) in backDigit"
                :key="index"
                class="w-3/12 items-center text-center justify-center flex digit flex-col digit-flip"
                :style="{ transform: `rotateX(${isAnimating[index]}deg)` }"
              >
                <div class="digit-front">{{ frontDigit[index] }}</div>
                <div class="digit-back">{{ back }}</div>
              </div> -->
            </div>
          </div>
        </div>
      </div>

      <!-- Tezgah Detayları -->

      <!-- Duruşları Getir -->
      <div class="p-8" v-if="getType == 'stop'" :key="'uus'">
        <duruslari-duzenle :tezgahKod="getSelectedStand" />
      </div>
      <!-- Duruşları Getir -->

      <!-- Üretim Hareketleri -->
      <div class="p-8" :key="'uretim'" v-if="getType == 'productionMove'">
        <uretim-hareketleri :tezgahObject="tezgahObject" />
      </div>
      <!-- Üretim Hareketleri -->
    </TransitionGroup>
    <vs-popup
      class="holamundo"
      title="Barkod Okutma"
      :active.sync="popupCamera"
    >
      <div class="vx-row">
        <div class="vx-col w-full">
          <BarcodeCamera @listener="listener" v-if="this.popupCamera" />
        </div>
      </div>
      <div class="vx-row" style="margin-top: 10px">
        <div class="vx-col w-full">
          <vs-button
            color="orange"
            class="w-full"
            style="float: center"
            @click="CamClose()"
            >Kapat</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-prompt
      @cancel="newCycleTime = 0"
      @accept="sendCycleTime"
      @close="newCycleTime = 0"
      :is-valid="newCycleTime > 0"
      :active.sync="cycleTimeDialog"
      accept-text="Uygula"
      cancel-text="Vazgeç"
      title="Çevrim Süresini Değiştir"
    >
      <div class="con-exemple-prompt">
        Çevrim Süresini Giriniz
        <vs-input
          type="number"
          v-model="newCycleTime"
          class="mt-4 mb-2 w-full"
        />
      </div>
    </vs-prompt>
    <vs-prompt
      @cancel="newProductionQuantity = 0"
      @accept="sendProductionQuantity"
      @close="newProductionQuantity = 0"
      :is-valid="newProductionQuantity > 0"
      :active.sync="productionQuantityDialog"
      accept-text="Uygula"
      cancel-text="Vazgeç"
      title="İş Emri Miktarını Değiştir"
    >
      <div class="con-exemple-prompt">
        İş Emri Miktarı
        <vs-input
          type="number"
          v-model="newProductionQuantity"
          class="mt-4 mb-2 w-full"
        />
      </div>
    </vs-prompt>
    <vs-popup
      background-color="rgba(51,50,50,.6)"
      class=""
      title=""
      :active.sync="barcodePopup"
    >
      <vx-input-group class="mb-base">
        <template slot="prepend">
          <div class="prepend-text bg-primary">
            <span
              style="min-width: 150px"
              class="flex items-start cursor-pointer"
              @click="BarcodeRead()"
              >Barkod Okutma
              <feather-icon icon="CameraIcon" svgClasses="w-5 h-5 ml-1" />
            </span>
          </div>
        </template>

        <vs-input
          placeholder="Barkod"
          v-model="barcodeCode"
          icon-no-border
          class="w-full"
        />
      </vx-input-group>
    </vs-popup>
  </div>
</template>
<script>
import VuePerfectScrollbar from "vue-perfect-scrollbar";
import VueApexCharts from "vue-apexcharts";
import StatisticsCardLine from "@/components/statistics-cards/StatisticsCardLine.vue";
import ChangeTimeDurationDropdown from "@/components/ChangeTimeDurationDropdown.vue";
import { mapGetters } from "vuex";
import apexChatData from "../dinamicviewer/apexChartData";
import BarcodeCamera from "./camera/cameraComponent.vue";
import notify from "devextreme/ui/notify";
import moment from "moment";
import Tick from "@pqina/flip";
import "@pqina/flip/dist/flip.min.css";
import durationSvg from "@/assets/images/duration_time.svg";
import stopSvg from "@/assets/images/stoptime.svg";
import productLine from "@/assets/images/product_line.svg";
import powerIcon from "@/assets/images/powerIcon.svg";
import totatProduct from "@/assets/images/toplamuretim.svg";
import scanBarcode from "@/assets/images/scanbarcode.svg";
import cycleTimer from "@/assets/images/cycletimer.svg";
import miktar from "@/assets/images/miktar.svg";
import nedendurdu from "@/assets/images/nedendurdu.png";
import uretimh from "@/assets/images/uretim_hareketleri.svg";
import DuruslariDuzenle from "./pageComponent/DuruslariDuzenle.vue";
import UretimHareketleri from "./pageComponent/UretimHareketleri.vue";

export default {
  components: {
    VueApexCharts,
    StatisticsCardLine,
    VuePerfectScrollbar,
    ChangeTimeDurationDropdown,
    BarcodeCamera,
    DuruslariDuzenle,
    UretimHareketleri,
  },
  filters: {
    k_formatter(value) {
      if (!value) return "";
      return Math.abs(value) > 999
        ? Math.sign(value) * (Math.abs(value) / 1000).toFixed(1) + "k"
        : value;
    },
  },
  data() {
    return {
      uretimh: uretimh,
      miktar: miktar,
      cycleTimer: cycleTimer,
      barcodePopup: false,
      getPlcStatus: false,
      productionQuantityDialog: false,
      newProductionQuantity: 0,
      newCycleTime: 0,
      cycleTimeDialog: false,
      productCode: 0,
      productName: "",
      series: [
        {
          data: [
            {
              x: "Çalışma",
              y: [
                new Date("2019-03-02").getTime(),
                new Date("2019-03-04").getTime(),
              ],
            },
            {
              x: "Durma",
              y: [
                new Date("2019-03-04").getTime(),
                new Date("2019-03-08").getTime(),
              ],
            },
          ],
        },
      ],
      chartOptions: {
        chart: {
          height: 350,
          type: "rangeBar",
        },
        plotOptions: {
          bar: {
            horizontal: true,
          },
        },
        xaxis: {
          type: "datetime",
        },
      },
      chartOptions: {
        chart: {
          height: 350,
          type: "rangeBar",
        },
        plotOptions: {
          bar: {
            borderRadius: 10,
            horizontal: true,
          },
        },
        dataLabels: {
          enabled: true,
          formatter: function (val) {
            var a = moment(val[0]);
            var b = moment(val[1]);
            var diff = b.diff(a, "days");
            return diff + (diff > 1 ? " days" : " day");
          },
        },
        fill: {
          type: "gradient",
          gradient: {
            shade: "light",
            type: "vertical",
            shadeIntensity: 0.25,
            gradientToColors: undefined,
            inverseColors: true,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [50, 0, 100, 100],
          },
        },
        xaxis: {
          type: "datetime",
        },
        legend: {
          position: "top",
        },
      },
      barcodeCode: "",
      popupCamera: false,
      apexChatData,
      themeColors: ["#7367F0", "#28C76F", "#EA5455", "#FF9F43", "#1E1E1E"],
      mixedChart: {
        series: [
          {
            name: "TEAM A",
            type: "column",
            data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30],
          },
          {
            name: "TEAM B",
            type: "area",
            data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43],
          },
          {
            name: "TEAM C",
            type: "line",
            data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39],
          },
        ],
        chartOptions: {
          colors: this.themeColors,
          chart: {
            stacked: false,
          },
          stroke: {
            width: [0, 2, 5],
            curve: "smooth",
          },
          plotOptions: {
            bar: {
              columnWidth: "50%",
            },
          },

          fill: {
            opacity: [0.85, 0.25, 1],
            gradient: {
              inverseColors: false,
              shade: "light",
              type: "vertical",
              opacityFrom: 0.85,
              opacityTo: 0.55,
              stops: [0, 100, 100, 100],
            },
          },
          labels: [
            "01/01/2003",
            "02/01/2003",
            "03/01/2003",
            "04/01/2003",
            "05/01/2003",
            "06/01/2003",
            "07/01/2003",
            "08/01/2003",
            "09/01/2003",
            "10/01/2003",
            "11/01/2003",
          ],
          markers: {
            size: 0,
          },
          xaxis: {
            type: "datetime",
          },
          yaxis: {
            title: {
              text: "Points",
            },
            min: 0,
          },
          tooltip: {
            shared: true,
            intersect: false,
            y: {
              formatter(y) {
                if (typeof y !== "undefined") {
                  return `${y.toFixed(0)} points`;
                }
                return y;
              },
            },
          },
        },
      },
      subscribersGained: {
        series: [
          {
            name: "Tezgah",
            data: [28, 40, 36, 52, 38, 60, 55],
          },
        ],
        analyticsData: {
          subscribers: 92600,
        },
      },
      durationSvg: durationSvg,
      stopSvg: stopSvg,
      productLine: productLine,
      powerIcon: powerIcon,
      totatProduct: totatProduct,
      scanBarcode: scanBarcode,
      nedendurdu: nedendurdu,
    };
  },
  async mounted() {
    console.log("girdi");
    await this.$store.dispatch("signalRStore/startPlcHub");
    await this.$store.dispatch("scadaBildirimStore/fetchScada");
    this.$store.dispatch("signalRStore/fetchPlcData");
    this.$store.dispatch("scadaBildirimStore/fetchJobOrders");
    if (this.getType == "plc") {
      this.$store.commit("scadaBildirimStore/resetUnitsProduced");
      this.$nextTick(() => {
        if (this.$refs.tick) {
          this._tick = Tick.DOM.create(this.$refs.tick, {
            value: this.getUnitsProduced,
          });
        } else {
          console.error("this.$refs.tick bulunamadı.");
        }
      });
      this.$store.commit(
        "scadaBildirimStore/setSelectedStand",
        this.getSelectedStand
      );
      this.$store.dispatch(
        "signalRStore/listenPlcOrder",
        this.getSelectedStand
      );
      this.$store
        .dispatch("scadaBildirimStore/fetchJobOrders", this.getSelectedBarcode)
        .then((res) => {
          if (res) {
            this.productCode = res.productCode;
            this.productName = res.product;
          }
        })
        .catch((err) => {
          console.log("err :>> ", err);
        });
    }
  },
  destroyed() {
    console.log("girdi :>> ");
    this.$store.dispatch("signalRStore/stopListeningPlc");
  },
  computed: {
    tezgahObject() {
      return {
        TezgahKod: this.getSelectedStand,
        Mps: this.getSelectedBarcode,
      };
    },
    productionQuantity: {
      get() {
        return this.getProductionQuantity;
      },
      set(value) {
        this.$store.commit("scadaBildirimStore/setProductionQuantity", value);
      },
    },
    cycleTime: {
      get() {
        return this.getCycleTime;
      },
      // Setter -> Vuex mutation'ına commit yap
      set(value) {
        this.$store.commit("scadaBildirimStore/setCycleTime", value);
      },
    },
    isOnline() {
      return (section) => {
        if (
          this.connectedStatus.find((name) => name.PLC_KOD == section.PLC_KOD)
        ) {
          return true;
        } else {
          return false;
        }
      };
    },
    ...mapGetters("scadaBildirimStore", [
      "getSection",
      "getStand",
      "getType",
      "getJobOrder",
      "getSelectedStand",
      "getSelectedBarcode",
      "getCycleTime",
      "getProductionQuantity",
      "getUnitsProduced",
      "getLastTime",
    ]),
    ...mapGetters("scadaBildirimStore", {
      connectedStatus: "getSectionConnectStatus",
      plcStatus: "getPlcStatus",
      momentaryStopTime: "getMomentaryStopTime",
      stopTime: "getStopTime",
      dynamicCycleTime: "getDynamicCycleTime",
      totalCycleTime: "getTotalCycleTime",
    }),
  },
  methods: {
    setType(move = null) {
      if (!move) {
        this.$store.commit("scadaBildirimStore/setType", "stop");
      } else {
        this.$store.commit("scadaBildirimStore/setType", move);
      }
    },
    formatDate(date) {
      if (date) {
        let tarihString = date.toString();

        // Tarih dizgesini mikro saniyeler kısmını düzeltmek için substring ile kesiyoruz
        let duzeltilmisTarihString = tarihString.substring(0, 23); // '2024-09-13T15:03:18.809'

        const tarih = new Date(duzeltilmisTarihString);

        if (!isNaN(tarih)) {
          const turkceTarih = tarih.toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
          return turkceTarih;
        } else {
          console.log("Geçersiz tarih formatı");
        }
      }
    },
    formatTime(ms) {
      let totalSeconds = Math.trunc(ms); // Milisaniyeyi saniyeye çevir ve noktadan öncesini al

      if (ms < 1 && ms > 0) {
        let formattedNum = ms.toFixed(1);
        const resolveTime = {
          first: "00",
          firstText: "SAAT",
          second: String(minutes).padStart(2, "0"),
          secondText: "DAKİKA",
          third: formattedNum,
          thirdText: "SANİYE",
        };
        return resolveTime;
      }
      if (totalSeconds < 60) {
        const resolveTime = {
          first: "00",
          firstText: "SAAT",
          second: "00",
          secondText: "DAKİKA",
          third: String(totalSeconds).padStart(2, "0"),
          thirdText: "SANİYE",
        };
        return resolveTime; // Saniye olarak döndür
      }

      let minutes = Math.trunc(totalSeconds / 60); // Saniyeden dakikaya çevir
      if (minutes < 60) {
        const resolveTime = {
          first: "00",
          firstText: "SAAT",
          second: String(minutes).padStart(2, "0"),
          secondText: "DAKİKA",
          third: String(totalSeconds % 60).padStart(2, "0"),
          thirdText: "SANİYE",
        };

        return resolveTime; // Dakika olarak döndür
      }
      let hours = Math.trunc(minutes / 60); // Dakikadan saate çevir
      if (hours < 24) {
        const resolveTime = {
          first: String(hours).padStart(2, "0"),
          firstText: "SAAT",
          second: String(minutes % 60).padStart(2, "0"),
          secondText: "DAKİKA",
          third: String(totalSeconds % 60).padStart(2, "0"),
          thirdText: "SANİYE",
        };
        return resolveTime; // Saat olarak döndür
      }

      let day = Math.trunc(hours / 24);
      const resolveTime = {
        first: String(hours % 24).padStart(2, "0"),
        firstText: "SAAT",
        second: String(minutes % 60).padStart(2, "0"),
        secondText: "DAKİKA",
        third: String(totalSeconds % 60).padStart(2, "0"),
        thirdText: "SANİYE",
        day: day,
      };
      return resolveTime; // Saat olarak döndür
    },
    sendProductionQuantity() {
      if (this.getSelectedBarcode.length > 0) {
        const payload = {
          barcode: this.getSelectedBarcode,
          plcCode: this.getSelectedStand,
          productionQuantity: this.newProductionQuantity,
        };
        this.$store.dispatch("signalRStore/sendProductionQuantity", payload);
        notify("İşlem Başarılı", "success", 1000);
      } else {
        notify("Lütfen Barkod Eşleştiriniz", "danger", 1000);
      }
    },
    openProductionQuantity() {
      this.productionQuantityDialog = true;
      this.newProductionQuantity = this.productionQuantity;
    },
    openCycleTime() {
      this.cycleTimeDialog = true;
      console.log("this.getCycleTime :>> ", this.getCycleTime);
      this.newCycleTime = this.getCycleTime;
    },
    sendCycleTime() {
      if (this.getSelectedBarcode.length > 0) {
        const payload = {
          plcCode: this.getSelectedStand,
          cycleTime: this.newCycleTime,
        };
        this.$store.dispatch("signalRStore/sendCycleTime", payload);
        notify("İşlem Başarılı", "success", 1000);
      } else {
        notify("Lütfen Barkod Eşleştiriniz", "danger", 1000);
      }
    },

    listener(listener) {
      this.barcodeCode = listener;
      console.log(this.barcodeCode);
      this.popupCamera = false;
      this.listele();
    },
    BarcodeRead() {
      this.popupCamera = true;
    },
    generateIncreasingArray(length = 6) {
      const minValue = 1;
      const maxValue = 100;
      const array = [];

      for (let i = 0; i < length; i++) {
        const randomValue =
          Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
        array.push(randomValue);
      }

      const series = [
        {
          name: "Tezgah",
          data: array,
        },
      ];
      return series;
    },
    generateRandomValue() {
      return Math.floor(Math.random() * (100000 - 0 + 1)) + 0;
    },
    getBack() {
      this.$store.commit("scadaBildirimStore/getBack");
    },
    getIcon(section) {
      switch (section) {
        case "OYUNCAK":
          return {
            icon: "DribbbleIcon",
            color: "success",
          };
        case "COSBY FUN":
          return {
            icon: "DiscIcon",
            color: "danger",
          };
        case "PAKETLEME":
          return {
            icon: "ShoppingBagIcon",
            color: "warning",
          };
        default:
          return "";
      }
    },
    selectSection(selected) {
      console.log("selected :>> ", selected);
      this.$store.commit("scadaBildirimStore/setStand", selected);
      this.$store.commit("scadaBildirimStore/setSelectedSection", selected);
    },
    selectStand(selected) {
      console.log("selected :>> ", selected);
      this.$store.commit("scadaBildirimStore/setPlc", selected);
      this.$store.commit(
        "scadaBildirimStore/setSelectedStand",
        selected.TEZGAH_KOD
      );
      this.$store.dispatch("signalRStore/listenPlcOrder", selected.TEZGAH_KOD);
    },
  },
  watch: {
    getType(newValue) {
      if (newValue == "stop" || newValue == "productionMove") {
      } else if (newValue == "plc") {
        this.$store.commit("scadaBildirimStore/resetUnitsProduced");
        this.$nextTick(() => {
          if (this.$refs.tick) {
            this._tick = Tick.DOM.create(this.$refs.tick, {
              value: this.getUnitsProduced,
            });
          } else {
            console.error("this.$refs.tick bulunamadı.");
          }
        });
      } else {
        this.productName = "";
        this.productCode = 0;
        Tick.DOM.destroy(this.$refs.tick);
        this.$store.commit("scadaBildirimStore/resetData");
        this.$store.commit("scadaBildirimStore/resetSelectedBarcode");
        this.$store.dispatch("signalRStore/stopListeningPlc");
      }
    },
    getUnitsProduced(newValue, oldValue) {
      if (this._tick) {
        this._tick.value = newValue;
      }
    },
    getSelectedBarcode(newValue, oldValue) {
      console.log("newValue :>> ", newValue);
      if (newValue !== oldValue && newValue !== "0") {
        this.$store
          .dispatch(
            "scadaBildirimStore/fetchJobOrders",
            this.getSelectedBarcode
          )
          .then((res) => {
            if (res) {
              this.productCode = res.productCode;
              this.productName = res.product;
            }
          })
          .catch((err) => {
            console.log("err :>> ", err);
          });
      }
    },
    barcodeCode(value) {
      if (value.length == 18) {
        this.$vs.loading({
          container: "#div-with-loading",
          scale: 1,
        });
        this.$store
          .dispatch("scadaBildirimStore/fetchJobOrders", value)
          .then((response) => {
            if (response.status == 200) {
              // this.$store.commit(
              //   "scadaBildirimStore/setSelectedBarcode",
              //   this.barcodeCode
              // );
              this.barcodeCode = "";
              this.cycleTime = response.cycleTime;
              this.productionQuantity = response.jobOrder;
              this.productCode = response.productCode;
              this.productName = response.product;
              this.barcodePopup = false;
              this.$store.dispatch("signalRStore/sendProductionQuantity", {
                barcode: value,
                productionQuantity: response.jobOrder,
                plcCode: this.getSelectedStand,
              });
              this.$store.dispatch("signalRStore/sendCycleTime", {
                plcCode: this.getSelectedStand,
                cycleTime: response.cycleTime,
              });

              notify("İşlem Başarılı", "success", 1000);
            } else {
              notify("İş Emri Bulunamadı", "error", 1500);
              this.barcodeCode = "";
            }
            this.$vs.loading.close("#div-with-loading > .con-vs-loading");
          })
          .catch((err) => {
            console.error(err);
            this.$vs.loading.close("#div-with-loading > .con-vs-loading");
          });
      }
    },
  },
};
</script>
<style>
.square {
  flex: 1 1 25%;
  box-sizing: border-box;
  min-width: 170px;
  max-width: 24%;
}
/* table > tr > td :first-child {
  color: #333232;
} */
tr td:last-child {
  font-weight: bold;
}
.last_time {
  color: white;
  padding: 10px;
  margin: 5px;
  background-color: rgb(51, 50, 50);
  box-shadow: rgb(136, 136, 136) 0px 0px 11px 2px;
  border-radius: 15px;
}
.detailTable td {
  padding: 10px 0px;
}
.detailTable {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
}
.countContainer {
  padding: 20px;
  border-radius: 15px;
  background-color: #ffffff1f;
  box-shadow: inset 0 0 20px 9px #e2e2e29c;
  flex: 1 1 49%;
}
.cardSquare > div {
  padding: 10px;
  /* margin: 5px; */
  background-color: rgb(58 103 130);
  box-shadow: rgb(170 207 234) 0px 0px 5px 2px;
  border-radius: 15px;
}
.cardSquare img {
  padding: 0px 25px;
}
.timeRow2 > div:nth-child(1),
.timeRow > div:nth-child(2),
.timeRow > div:nth-child(4),
.timeRow > div:nth-child(6) {
  font-size: calc(2.7vw + 30px);
}
.timeRow2 > div:nth-child(2),
.timeRow > div:nth-child(1),
.timeRow > div:nth-child(3),
.timeRow > div:nth-child(5),
.timeRow > div:nth-child(7) {
  font-size: calc(0.7vw + 10px);
}
.timeRow2,
.timeRow {
  color: white;
  font-weight: bold;
  align-items: center;
}
.icon-title {
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
}
.close {
  filter: invert(33%) sepia(100%) saturate(10000%) drop-shadow(0 0 10px red);
}
.open {
  filter: invert(76%) sepia(100%) saturate(10000%) hue-rotate(90deg)
    drop-shadow(0 0 10px green);
}
.tick {
  /* font-size: 100px; */
  font-size: calc(4vw + 15px);
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
.onCard:hover {
  box-shadow: 0px -1px 4px 5px lightblue !important;
}
</style>
