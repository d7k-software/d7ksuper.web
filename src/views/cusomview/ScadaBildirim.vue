<template>
  <div id="div-with-loading" class="vs-con-loading__container h-2/3">
    <div class="flex w-full justify-center mb-8">
      <h2 class="text-primary" v-if="getType !== 'plc' && getType !== 'stop'">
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
                    ? `${getSelectedStand} Üretim Hareketleri`
                    : ""
        }}
      </h2>
      <div class="flex w-3/5 justify-around items-center" v-if="getType == 'plc'">
        <div class="flex flex-col text-center">
          <h2 style="width: 300px;">
            <b>
              {{ getSelectedStand }}
            </b>
          </h2>
          {{ getSelectedStandName }}
        </div>

        <img style="width: 300px;object-fit: contain" src="https://link.d7ksuper.com/logo/d7k.png"
          class="fill-current text-primary w-32">
        <h2 style="width: 300px;text-align: right;">
          <b>
            {{ getShiftName }}
          </b>
          Vardiyası
        </h2>
      </div>
      <div v-if="getType == 'stop'">
        <h4 class>
          <b>Tezgah Kodu:</b>
          {{ getSelectedStand }}
        </h4>
      </div>
      <div style="
          border-radius: 20px;
          color: white;
          position: absolute;
          left: 0px;
          background-color: #000000;
          user-select: none;
        " class="flex justify-center cursor-pointer" v-if="getSection && getStand.length > 1" @click="getBack">
        <feather-icon icon="SkipBackIcon"
          class="p-3 inline-flex rounded-full align-self-end text-success"></feather-icon>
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
    <div v-if="getType == 'plc'" class="flex absolute flex-col items-end" style="top: 0px; right: 0px">
      <vs-switch v-model="isAuto" color="dark">
        <span slot="on">Otomatik</span>
        <span slot="off">Seçili</span>
      </vs-switch>
      <div>
        <Transition name="shiftFade">
          <div v-if="!isAuto" class="flex gap-2 my-2">
            <vs-radio color="dark" v-model="runType" vs-value="Vardiya">Vardiya</vs-radio>
            <vs-radio color="dark" v-model="runType" vs-value="Toplam">Toplam</vs-radio>
          </div>
        </Transition>
      </div>
    </div>
    <TransitionGroup name="list">
      <!-- Bölümler -->
      <div class="vx-row justify-center p-5" v-if="
        getSection &&
        getStand.length < 1 &&
        getType !== 'plc' &&
        getType !== 'stop'
      " :key="'section'">
        <div class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base" v-for="(section, index) in getSection"
          :key="index" @click="selectSection(section)">
          <div class="items-center justify-center text-center px-2 py-8 onCard cursor-pointer text-primary flex" :style="{
            minHeight: '150px',
            boxShadow: '0px 0px 5px 1px #88888887',
            borderRadius: '10px',
            transition: 'all ease 0.3s',
            fontWeight: 'bolder',
            position: 'relative',
          }">
            <div :style="{
              display: 'flex',
              position: 'absolute',
              top: '5px',
              right: '5px',
              backgroundColor: isOnline(section) ? '#0aff0a8f' : '#ffbaba9e',
              borderRadius: '20px',
              padding: '3px 15px',
              alignItems: 'center',
              columnGap: '9px',
            }">
              <span :style="{
                color: isOnline(section)
                  ? '#18a818 !important'
                  : 'red !important',
              }" v-if="!isOnline(section)">
                Sinyal Yok
              </span>
              <feather-icon :icon="isOnline(section) ? 'WifiIcon' : 'WifiOffIcon'" :style="{
                width: '15px',
                height: '15px',
                color: isOnline(section) ? 'rgb(18 84 18)' : 'red',
              }" />
            </div>
            {{ section.BOLUM }}
          </div>
        </div>
      </div>
      <!-- Bölümler -->

      <!-- Tezgahlar -->
      <div class="vx-row justify-center px-5 gap-4" v-if="
        getStand.length > 0 &&
        getType !== 'plc' &&
        getType !== 'stop' &&
        getType !== 'productionMove'
      " :key="'stand'">

        <div
          class="vx-col w-full sm:w-1/2 md:w-1/2 lg:w-1/4 xl:w-1/4 mb-base items-center justify-center onCard cursor-pointer flex"
          v-for="(stand, index) in getStand" :key="index" @click="selectStand(stand)" :style="{
            minHeight: '250px',
            boxShadow: getShadowColor(getStandStats(stand.TEZGAH_KOD).statu),
            borderRadius: '10px',
            transition: 'all ease 0.3s',
            position: 'relative',
          }">

          <div :style="{
            position: 'absolute',
            top: '10px',
            right: '10px',
            width: '70px',
            height: '70px',
            borderRadius: '50%'
          }">
            <Lottie :options="animationOptions" v-on:animCreated="handleAnimation"
              v-if="getStandStats(stand.TEZGAH_KOD).statu == 'U'" />
            <img v-if="getStandStats(stand.TEZGAH_KOD).statu == 'G'" :src="stopedGearSvg" alt=""
              style="object-fit: contain;width: 70px;">
            <img v-if="getStandStats(stand.TEZGAH_KOD).statu == 'D'" :src="stopGearSvg" alt=""
              style="object-fit: contain;width: 70px;">
          </div>
          <div>
            <table>
              <tr>
                <td class="text-center font-bold mb-1" style="color: black; font-size: 20px">
                  {{ stand.TEZGAH_KOD }}
                </td>
              </tr>
              <tr>
                <td class="text-primary">{{ stand.TEZGAH_AD }}</td>
              </tr>
              <tr>
                <td class="text-center">Miktar : {{ new
                  Intl.NumberFormat("tr-TR").format(getStandStats(stand.TEZGAH_KOD).adet) }}</td>
              </tr>
            </table>
          </div>
        </div>

      </div>
      <!-- Tezgahlar -->

      <!-- Tezgah Detayları -->
      <div class="flex w-full justify-end relative" v-if="getType == 'plc'" :key="'plc2'" style="height: min-content">

        <div class="flex w-1/2 flex-col gap-y-2 " style="height:100%;position: absolute;left:0px">
          <div class="flex absolute" style="top:10px;right: 10px;height:50px;width: 2.6vw;cursor: pointer;z-index: 2;"
            @click="settings = true" v-if="butonyetkiBilgisi">
            <img :src="settingsSvg" alt=""
              style="filter: invert(100%);object-fit: contain;width:2.6vw;cursor: pointer;">
          </div>

          <div style="
              background-color: #333232;
              box-shadow: none;
              color: white;
              font-size: 0.8vw;
              justify-content: space-between;
              height: min-content
            " class="flex countContainer flex-col text-left box-border">
            <table class="detailTable">
              <colgroup>
                <col style="width: 25%" />
                <col style="width: 15px" />
                <col style="width: auto" />
                <col style="width: 20%" />
                <col style="width: 15px" />
                <col style="width: auto" />

              </colgroup>
              <tbody>
                <tr>
                  <td>
                    <div class="flex">
                      <div class="flex justify-center font-bold" style="
                          border-radius: 5px;
                          color: white;
                          font-size: calc(1.5vw) !important;
                          text-shadow: 0 2px 10px #000000;
                        ">
                        <transition name="shiftFade" mode="out-in">
                          <span v-if="isShift" key="shift">{{ "Vardiya Adet" }}</span>
                          <span v-else key="total">{{ "Toplam Adet" }}</span>
                        </transition>
                      </div>
                    </div>
                  </td>
                  <td>:</td>

                  <td colspan="4" class="pl-8">
                    <div class="flex tick font-bold" style="
                        text-shadow: 0 2px 10px #000000;
                        letter-spacing: 1vw;
                        color: white;
                        line-height: 1;
                      ">
                      <transition name="shiftFade" mode="out-in">
                        <span v-if="isShift" key="shift">
                          {{
                            new Intl.NumberFormat("tr-TR").format(
                              getShiftUnitsProduced
                            )
                          }}
                        </span>
                        <span v-else key="total">
                          {{
                            new Intl.NumberFormat("tr-TR").format(
                              getUnitsProduced
                            )
                          }}
                        </span>
                      </transition>
                    </div>
                  </td>
                </tr>
                <!-- <tr>
                  <td>TEZGAH ADI</td>
                  <td>:</td>
                  <td>{{ getSelectedStand }}</td>
                </tr> -->
                <tr>
                  <td class="font-bold">Ürün Adı</td>
                  <td>:&nbsp;</td>
                  <td colspan="4" class="font-normal">{{ productName }}</td>
                </tr>
                <tr>
                  <td class="font-bold">Ürün Kodu</td>
                  <td>:&nbsp;</td>
                  <td>{{ productCode }}</td>
                  <td class="font-bold">Çevrim Süresi</td>
                  <td>:</td>
                  <td class="font-normal">{{ cycleTime }}</td>
                </tr>
                <tr>
                  <td class="font-bold">İş Emri No</td>
                  <td>:&nbsp;</td>
                  <td>{{ getSelectedBarcode }}</td>
                  <td class="font-bold">
                    {{
                      isShift
                        ? "Vardiya Zamanı"
                        : "Son Hareket Zamanı"
                    }}
                  </td>
                  <td>:</td>
                  <td class="font-normal">
                    {{
                      isShift
                        ? formatDate(getShiftTime)
                        : formatDate(getLastTime)
                    }}
                  </td>
                </tr>

                <!-- <tr>
                  <td>ÜRETİLEN MİKTAR</td>
                  <td>:&nbsp;</td>
                  <td colspan="4">{{ new Intl.NumberFormat("tr-TR").format(getUnitsProduced) }}</td>
                </tr> -->
                <!-- <tr>
                  <td>BAKİYE MİKTARI</td>
                  <td>:&nbsp;</td>
                  <td colspan="4">{{ new Intl.NumberFormat("tr-TR").format(productionQuantity - getUnitsProduced) }}
                  </td>

                </tr>
                <tr>
                  <td>VARDİYA TİPİ</td>
                  <td>:&nbsp;</td>
                  <td colspan="4">{{ getShiftName }}</td>
                </tr> -->
              </tbody>
            </table>
            <table style="border-spacing: 10px;    white-space: nowrap;">
              <!-- <colgroup>
                <col style="width: 25%" />
                <col style="width: 15px" />
                <col style="width: 10%" />
                <col style="width: 17%" />
                <col style="width: 15px" />
                <col style="width: 10%" />
                <col style="width: 17%" />
                <col style="width: 15px" />
                <col style="width: auto" />

              </colgroup> -->
              <tbody>
                <tr>
                  <td class="p-2">
                    <div class="flex flex-col w-full items-center">
                      <span style="font-size:0.7vw">
                        İş Emri Miktarı
                      </span>
                      <div class="font-bold w-full mt-2 p-2 text-center "
                        style="background-color: white;color:black;font-size:1vw;border-radius: 5px;">
                        <div v-html="formattedJobOrder"></div>
                      </div>
                    </div>
                  </td>
                  <td class="p-2">
                    <div class="flex flex-col w-full items-center">
                      <span style="font-size:0.7vw;">
                        Üretilen Miktar
                      </span>
                      <div class="font-bold w-full mt-2 p-2 text-center "
                        style="background-color: white;color:black;font-size:1vw;border-radius: 5px;">
                        <!-- {{ new Intl.NumberFormat("tr-TR").format(getUnitsProduced) }} -->
                        <div v-html="formattedUnitsProduced"></div>
                      </div>

                    </div>
                  </td>
                  <td class="p-2">
                    <div class="flex flex-col w-full items-center">
                      <span style="font-size:0.7vw;font-weight: normal;">
                        Bakiye Miktar
                      </span>
                      <div class="font-bold w-full mt-2 p-2 text-center "
                        style="background-color: white;color:black;font-size:1vw;border-radius: 5px;">
                        <!-- {{
                          new Intl.NumberFormat("tr-TR").format(
                            productionQuantity - getUnitsProduced
                          )
                        }} -->
                        <div v-html="formattedBakiye"></div>

                      </div>
                    </div>
                  </td>

                </tr>
              </tbody>
            </table>
          </div>
          <div class="flex-col gap-2" style="height: 100%;display: flex;width: 100%;">
            <!-- Kare İkonlar -->
            <!-- <div class="cardSquare w-full gap-2 flex flex-row" style="height: 50%">
              <div class="flex w-1/4 square flex-col cursor-pointer "
                style="background: #a21a1a!important; height: 50%;" @click="resetJob()">
                <div class="flex mt-1 text-center justify-center font-bold" style="color: white">
                  Üretim Bitir
                </div>
                <img :src="resetSvg" class="object-contain " alt="" style="filter: invert(100%);height:70%  " />
              </div>
              <div class="flex w-1/4 square flex-col cursor-pointer " style="height: 50%;" @click="barcodePopup = true">
                <div class="flex mt-1 text-center justify-center font-bold" style="color: white">
                  Barkod Okutma
                </div>
                <img :src="scanBarcode" class="object-contain " alt="" style="filter: invert(100%);height:70%  " />
              </div>
              <div class="flex w-1/4 square flex-col cursor-pointer " style="height: 50%;"
                @click="setType('productionMove')">
                <div class="flex mt-1 text-center justify-center font-bold" style="color: white">
                  Üretim Hareketleri
                </div>
                <img :src="uretimh" class="object-contain " alt="" style="filter: invert(100%);height:70%  " />
              </div>
              <div class="flex w-1/4 square flex-col cursor-pointer " style="height: 50%;" @click="setType('stop')">
                <div class="flex mt-1 text-center justify-center font-bold" style="color: white">
                  Duruş Süresi Bildir
                </div>
                <img :src="nedendurdu" class="object-contain " alt="" style="filter: invert(100%);height:70%  " />
              </div>
            </div> -->
            <div class="cardSquare w-full flex flex-row gap-2" style="height: 50%">
              <div class="cursor-pointer d-flex flex-col justify-center"
                style="background: #a21a1a!important;width: 25%;max-height: 100%; height: 100%;" @click="resetJob()">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Üretim Bitir
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <img :src="resetSvg" alt="" style="filter: invert(100%);height: 100%;width: 2.6vw;" />
                </div>
              </div>
              <div class="cursor-pointer d-flex flex-col justify-center"
                style="width: 25%;max-height: 100%; height: 100%;" @click="barcodePopup = true">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Barkod Okutma
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <img :src="scanBarcode" alt="" style="filter: invert(100%);height: 100%;width: 2.6vw;" />
                </div>
              </div>
              <div class="cursor-pointer d-flex flex-col justify-center"
                style="width: 25%;max-height: 100%; height: 100%;" @click="setType('productionMove')">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Üretim Hareketleri
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <img :src="uretimh" alt="" style="filter: invert(100%);height: 100%;width: 2.6vw;" />
                </div>
              </div>
              <div class="cursor-pointer d-flex flex-col justify-center"
                style="width: 25%;max-height: 100%; height: 100%;" @click="setType('stop')">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Duruş Süresi Bildir
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <img :src="nedendurdu" alt=""
                    style="filter: invert(100%);height: 100%;width: 2.6vw;object-fit: contain;" />
                </div>
              </div>
            </div>
            <div class="cardSquare w-full flex flex-row gap-2" style="height: 50%">
              <div class="cursor-pointer  d-flex flex-col justify-center"
                style="width: 25%;max-height: 100%; height: 100%;" @click="operatorDialog2 = true">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Çalışan Operatör Sayısı
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <!-- <img :src="personelSvg" alt="" style="filter: invert(100%);height: 100%;width: 2.6vw;" /> -->
                  <div class="relative">
                    <div
                      style="align-items: center;justify-content:center;display: flex;position: absolute; z-index: 2;background-color: rgb(162, 26, 26) !important;right: -8px; font-size: 0.5vw;width: 1.4vw;height: 1.4vw; font-weight: bold;color: white;text-align: center;border-radius:25px ;padding: 5px">
                      {{ getOperatorNumber }}
                    </div>
                    <img :src="operatorSvg" alt=""
                      style="filter: invert(100%);height: 100%;width: 2.6vw;object-fit: contain;">
                  </div>

                </div>
              </div>
              <div class="cursor-pointer d-flex flex-col justify-center"
                style="width: 25%;max-height: 100%; height: 100%;" @click="fireDialog = true">
                <div class="flex text-center justify-center font-bold mt-1" style="color: white;font-size: 0.7vw;">
                  Fire / Kayıp Bildir
                </div>
                <div class="flex justify-center mt-1" style="width: 100%;height: 50%">
                  <img :src="fireSvg" alt="" style="filter: invert(100%);height: 100%;width: 2.6vw;" />
                </div>
              </div>
              <div class="cursor-not-allowed" style="width: 25%;max-height: 100%; height: 100%;">
              </div>
              <div class="cursor-not-allowed" style="width: 25%;max-height: 100%; height: 100%;">
              </div>
            </div>
            <!-- Kare İkonlar -->
          </div>
        </div>

        <!-- Anlık Bildirimler -->
        <div class="flex w-1/2"">
          <div class=" flex w-6/12 flex-col" style="flex: 1 1 50%; min-width: min-content">
          <div class="flex w-full px-2 items-center justify-center flex-col h-full">
            <!-- Time iconları -->
            <div class="flex gap-x-2 h-full" style="overflow: visible">
              <!-- Anlık Duruş Süresi -->
              <div class="flex w-1/4 flex-col justify-start" style="height: 100%;">
                <div class="flex flex-col h-full justify-between p-2" style="
                      background-color: #333232;
                      border-radius: 15px;
                    ">
                  <div class="flex mt-5 text-center justify-center font-bold flex-col items-center"
                    style="color: white">
                    <div style="min-height: 3em">
                      <span> Anlık Duruş Süresi</span>
                    </div>

                    <img :src="durationSvg" class="object-contain p-5 rounded-md w-4/5" alt=""
                      style="filter: invert(100%)" />
                  </div>

                  <div class="flex flex-col w-full timeRow mb-4" style="line-height: 1">
                    <div v-show="formatTime(momentaryStopTime).day">
                      {{ formatTime(momentaryStopTime).day }} GÜN
                    </div>
                    <div :style="formatTime(momentaryStopTime).first == '00'
                      ? 'color: #3d3b3b;'
                      : ''
                      ">
                      {{ formatTime(momentaryStopTime).first }}
                    </div>
                    <div :style="formatTime(momentaryStopTime).first == '00'
                      ? 'color: #3d3b3b;'
                      : ''
                      ">
                      {{ formatTime(momentaryStopTime).firstText }}
                    </div>
                    <div :style="formatTime(momentaryStopTime).first == '00' &&
                      formatTime(momentaryStopTime).second == '00'
                      ? 'color: #3d3b3b;'
                      : ''
                      ">
                      {{ formatTime(momentaryStopTime).second }}
                    </div>
                    <div :style="formatTime(momentaryStopTime).first == '00' &&
                      formatTime(momentaryStopTime).second == '00'
                      ? 'color: #3d3b3b;'
                      : ''
                      ">
                      {{ formatTime(momentaryStopTime).secondText }}
                    </div>
                    <div>{{ formatTime(momentaryStopTime).third }}</div>
                    <div>{{ formatTime(momentaryStopTime).thirdText }}</div>
                  </div>
                </div>
              </div>
              <!-- Anlık Duruş Süresi -->
              <!-- Duruş Süresi -->
              <div class="flex w-1/4 flex-col justify-start" style="height: 100%;">
                <div class="flex flex-col h-full justify-between p-2" style="
                      background-color: #333232;
                      border-radius: 15px;
                    ">
                  <div class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                    style="color: white">
                    <div style="min-height: 3em">
                      <Transition name="shiftFade" mode="out-in">
                        <span v-if="isShift" key="shiftStopTime">Vardiya Duruş Süresi</span>
                        <span v-else key="stopTime">Duruş Süresi</span>
                      </Transition>
                    </div>

                    <img :src="stopSvg" class="object-contain p-5 rounded-md w-4/5" alt=""
                      style="filter: invert(100%)" />
                  </div>
                  <Transition name="shiftFade" mode="out-in">
                    <div v-if="isShift" class="flex flex-col w-full timeRow mb-4" style="line-height: 1"
                      key="shiftStopTimeStat">
                      <div v-show="formatTime(getShiftStopTime).day">
                        {{ formatTime(getShiftStopTime).day }} GÜN
                      </div>

                      <div :style="formatTime(getShiftStopTime).first == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(getShiftStopTime).first }}
                      </div>
                      <div :style="formatTime(getShiftStopTime).first == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(getShiftStopTime).firstText }}
                      </div>
                      <div :style="formatTime(getShiftStopTime).first == '00' &&
                        formatTime(getShiftStopTime).second == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(getShiftStopTime).second }}
                      </div>
                      <div :style="formatTime(getShiftStopTime).first == '00' &&
                        formatTime(getShiftStopTime).second == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(getShiftStopTime).secondText }}
                      </div>
                      <div>{{ formatTime(getShiftStopTime).third }}</div>
                      <div>{{ formatTime(getShiftStopTime).thirdText }}</div>
                    </div>
                    <div v-else class="flex flex-col w-full timeRow mb-4" style="line-height: 1" key="stopTimeStat">
                      <div v-show="formatTime(stopTime).day">
                        {{ formatTime(stopTime).day }} GÜN
                      </div>

                      <div :style="formatTime(stopTime).first == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(stopTime).first }}
                      </div>
                      <div :style="formatTime(stopTime).first == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(stopTime).firstText }}
                      </div>
                      <div :style="formatTime(stopTime).first == '00' &&
                        formatTime(stopTime).second == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(stopTime).second }}
                      </div>
                      <div :style="formatTime(stopTime).first == '00' &&
                        formatTime(stopTime).second == '00'
                        ? 'color: rgb(61, 59, 59);'
                        : ''
                        ">
                        {{ formatTime(stopTime).secondText }}
                      </div>
                      <div>{{ formatTime(stopTime).third }}</div>
                      <div>{{ formatTime(stopTime).thirdText }}</div>
                    </div>
                  </Transition>
                </div>
              </div>
              <!-- Duruş Süresi -->
              <!-- Toplam Üretim -->
              <div class="flex w-1/4 flex-col justify-start" style="height: 100%;">
                <div class="flex flex-col h-full justify-between p-2" style="
                      background-color: #333232;
                      border-radius: 15px;
                    ">
                  <div class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                    style="color: white">
                    <div style="min-height: 3em">
                      <Transition name="shiftFade" mode="out-in">
                        <span v-if="isShift" key="shiftTotalTime">Vardiya Üretim Süresi</span>
                        <span v-else key="totalTime">Üretim Süresi</span>
                      </Transition>
                    </div>
                    <img :src="totatProduct" class="object-contain p-5 rounded-md w-4/5" alt=""
                      style="filter: invert(100%)" />
                  </div>
                  <Transition name="shiftFade" mode="out-in">
                    <div v-if="isShift" key="shiftTotalTimeStats" class="flex flex-col w-full timeRow mb-4"
                      style="line-height: 1">
                      <div v-show="formatTime(getShiftTotalCycleTime).day">
                        {{ formatTime(getShiftTotalCycleTime).day }} GÜN
                      </div>
                      <div :style="formatTime(getShiftTotalCycleTime).first == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(getShiftTotalCycleTime).first }}
                      </div>
                      <div :style="formatTime(getShiftTotalCycleTime).first == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(getShiftTotalCycleTime).firstText }}
                      </div>
                      <div :style="formatTime(getShiftTotalCycleTime).first == '00' &&
                        formatTime(getShiftTotalCycleTime).second == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(getShiftTotalCycleTime).second }}
                      </div>
                      <div :style="formatTime(getShiftTotalCycleTime).first == '00' &&
                        formatTime(getShiftTotalCycleTime).second == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(getShiftTotalCycleTime).secondText }}
                      </div>
                      <div>
                        {{ formatTime(getShiftTotalCycleTime).third }}
                      </div>
                      <div>
                        {{ formatTime(getShiftTotalCycleTime).thirdText }}
                      </div>
                    </div>
                    <div v-else key="totalTimeStats" class="flex flex-col w-full timeRow mb-4" style="line-height: 1">
                      <div v-show="formatTime(totalCycleTime).day">
                        {{ formatTime(totalCycleTime).day }} GÜN
                      </div>
                      <div :style="formatTime(totalCycleTime).first == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(totalCycleTime).first }}
                      </div>
                      <div :style="formatTime(totalCycleTime).first == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(totalCycleTime).firstText }}
                      </div>
                      <div :style="formatTime(totalCycleTime).first == '00' &&
                        formatTime(totalCycleTime).second == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(totalCycleTime).second }}
                      </div>
                      <div :style="formatTime(totalCycleTime).first == '00' &&
                        formatTime(totalCycleTime).second == '00'
                        ? 'color: #3d3b3b;'
                        : ''
                        ">
                        {{ formatTime(totalCycleTime).secondText }}
                      </div>
                      <div>{{ formatTime(totalCycleTime).third }}</div>
                      <div>{{ formatTime(totalCycleTime).thirdText }}</div>
                    </div>
                  </Transition>
                </div>
              </div>
              <!-- Toplam Üretim -->
              <!-- Açık kapalı Statüsü -->
              <div class="flex w-1/4 flex-col justify-between gap-2" style="height: 100%">
                <div class="flex flex-col p-2" style="
                      background-color: #333232;
                      border-radius: 15px;
                      height: 40%
                    ">
                  <div class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                    style="color: white">
                    Tezgah Durumu
                    <img :src="powerIcon" class="object-contain p-5 rounded-md w-4/5" :class="{
                      open: plcStatus === 'U',
                      close: plcStatus !== 'U',
                    }" />
                  </div>
                </div>
                <div class="flex flex-col h-1/2 justify-between p-2" style="
                      background-color: #333232;
                      border-radius: 15px;
                      height: 100
                    ">
                  <div class="flex mt-4 text-center justify-center font-bold flex-col items-center"
                    style="color: white">
                    Anlık Çevrim Süresi
                    <img :src="productLine" class="object-contain p-5 rounded-md w-4/5" alt=""
                      style="filter: invert(100%)" />
                  </div>

                  <div class="flex flex-col w-full timeRow2 mb-4" style="line-height: 1">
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
      <!-- Anlık Bildirimler -->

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
  <vs-popup title="Fire Bildir" :active.sync="fireDialog">
    <div class="flex flex-col justify-center items-center gap-y-4">
      <div class="tableFire w-8/12 text-center" v-if="getFireList.length > 0"
        style="max-height:250px ;overflow-y: scroll;">
        <table class="w-full">
          <tr>
            <td>Miktar</td>
            <td>Sebep</td>
            <td>Açıklama</td>
          </tr>
          <tr v-for="fire, index in getFireList" :key="index">
            <td>
              {{ fire.MIKTAR }}
            </td>
            <td>{{ fire.SEBEPAD }}</td>
            <td>{{ fire.ACIKLAMA }}</td>
          </tr>
        </table>
      </div>
      <vs-select class="selectExample" label="Sebep Seçiniz" v-model="selectedSebep" autocomplete>
        <vs-select-item :key="index" :value="item" :text="item.SEBEPAD" v-for="item, index in getSebepKodAd" />
      </vs-select>
      <!-- <vs-input class="inputx" placeholder="Açıklama Giriniz" v-model="fireDescription" /> -->
      <vs-textarea label="Açıklama Giriniz" v-model="fireDescription" width="300px" />
      <vs-input-number v-model="updateFire" label="Fire Adedi:" />
      <vs-button @click="sendFire">Gönder</vs-button>
    </div>
  </vs-popup>
  <vs-popup title="Test List" :active.sync="plcBuzzer">
    <div class="flex flex-col">
      <div v-for="(buzzer, index) in getPlcBuzzer" :key="index">
        <!-- {{ buzzer }} -->
        <!-- <span>{{ buzzer.ALAN }}</span> -->
        <span><vs-checkbox @change="handleCheckboxChange(buzzer, $event)">{{ buzzer.ALAN }}</vs-checkbox></span>
      </div>
    </div>

  </vs-popup>
  <vs-popup title="Barkod Okutma" :active.sync="popupCamera">
    <div class="vx-row">
      <div class="vx-col w-full">
        <BarcodeCamera @listener="listener" v-if="this.popupCamera" />
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <vs-button color="orange" class="w-full" style="float: center" @click="CamClose()">Kapat</vs-button>
      </div>
    </div>
  </vs-popup>
  <vs-popup title="Ayarlar" :active.sync="settings">
    <div class="h-1/2 flex cardSquare w-full flex-wrap gap-2 justify-center mb-2 flex-row">
      <div class="flex square w-1/4 flex-col p-4 cursor-pointer" @click="openCycleTime()">
        <div class="flex mt-4 text-center justify-center font-bold mb-2" style="color: white">
          Çevrim Süresi
        </div>
        <img :src="cycleTimer" class="object-contain w-full" alt="" style="filter: invert(100%); margin-top: 5px;" />
      </div>
      <div class="flex square w-1/4 h-full flex-col p-4 cursor-pointer" @click="openProductionQuantity()">
        <div class="flex mt-4 text-center justify-center font-bold mb-2" style="color: white">
          İş Emri Miktarı
        </div>
        <img :src="miktar" class="object-contain w-full" alt="" style="filter: invert(100%); margin-top: 5px;" />
      </div>
      <div class="flex square w-1/4 flex-col p-4 cursor-pointer" @click="plcBuzzer = true">
        <div class="flex mt-4 text-center justify-center font-bold mb-2" style="color: white">
          Test
        </div>
        <!-- <img :src="cycleTimer" class="object-contain w-full" alt="" style="filter: invert(100%); margin-top: 5px" /> -->
      </div>
    </div>
  </vs-popup>
  <vs-prompt @cancel="newCycleTime = 0" @accept="sendCycleTime" @close="newCycleTime = 0" :is-valid="newCycleTime > 0"
    :active.sync="cycleTimeDialog" accept-text="Uygula" cancel-text="Vazgeç" title="Çevrim Süresini Değiştir">
    <div class="con-exemple-prompt">
      Çevrim Süresini Giriniz
      <vs-input type="number" v-model="newCycleTime" class="mt-4 mb-2 w-full" />
    </div>
  </vs-prompt>
  <vs-prompt @cancel="newProductionQuantity = 0" @accept="sendProductionQuantity" @close="newProductionQuantity = 0"
    :is-valid="newProductionQuantity > 0" :active.sync="productionQuantityDialog" accept-text="Uygula"
    cancel-text="Vazgeç" title="İş Emri Miktarını Değiştir">
    <div class="con-exemple-prompt">
      İş Emri Miktarı
      <vs-input type="number" v-model="newProductionQuantity" class="mt-4 mb-2 w-full" />
    </div>
  </vs-prompt>
  <vs-popup background-color="rgba(51,50,50,.6)" class="" title="" :active.sync="barcodePopup">
    <vx-input-group class="mb-base">
      <template slot="prepend">
        <div class="prepend-text bg-primary">
          <span style="min-width: 150px" class="flex items-start cursor-pointer" @click="BarcodeRead()">Barkod Okutma
            <feather-icon icon="CameraIcon" svgClasses="w-5 h-5 ml-1" />
          </span>
        </div>
      </template>

      <vs-input placeholder="Barkod" v-model="barcodeCode" icon-no-border class="w-full" />
    </vx-input-group>
  </vs-popup>
  <vs-prompt @cancel="" @close="" @accept="sendOperator" :is-valid="operatorCount > 0 && operatorCount < 100"
    :active.sync="operatorDialog" accept-text="Uygula" cancel-text="Vazgeç" title="Operatör Sayısı Belirle">
    <div class="con-exemple-prompt">
      Operatör Sayısı
      <vs-input type="number" v-model="operatorCount" class="mt-4 mb-2 w-full" />
    </div>
  </vs-prompt>
  <vs-prompt @cancel="" @close="" @accept="addOperator" :is-valid="operatorCount > 0 && operatorCount < 100"
    :active.sync="operatorDialog2" accept-text="Uygula" cancel-text="Vazgeç" title="Operatör Sayısı Belirle">
    <div class="con-exemple-prompt">
      Operatör Sayısı
      <vs-input type="number" v-model="operatorCount" class="mt-4 mb-2 w-full" />
    </div>
  </vs-prompt>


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
// import Tick from "@pqina/flip";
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
import settingsSvg from "@/assets/images/settings.svg"
import resetSvg from "@/assets/images/reset.svg"
import animationData from "@/assets/js/gear.json"
import Lottie from 'vue-lottie/src/lottie.vue'
import stopGearSvg from "@/assets/images/stopGear.svg"
import stopedGearSvg from "@/assets/images/stopedGear.svg"
import personelSvg from "@/assets/images/personel.svg"
import fireSvg from "@/assets/images/fire.svg"
import operatorSvg from "@/assets/images/operator.svg"



export default {
  components: {
    VueApexCharts,
    StatisticsCardLine,
    VuePerfectScrollbar,
    ChangeTimeDurationDropdown,
    BarcodeCamera,
    DuruslariDuzenle,
    UretimHareketleri,
    Lottie,
    moment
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
      fireDescription: null,
      selectedSebep: null,
      fireDialog: false,
      updateFire: 0,
      operatorSvg: operatorSvg,
      operatorDialog2: false,
      operatorPayload: {},
      operatorDialog: false,
      operatorCount: 0,
      fireSvg: fireSvg,
      personelSvg: personelSvg,
      settings: false,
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
      barcodeCode: "",
      popupCamera: false,
      apexChatData,
      durationSvg: durationSvg,
      stopSvg: stopSvg,
      productLine: productLine,
      powerIcon: powerIcon,
      totatProduct: totatProduct,
      scanBarcode: scanBarcode,
      nedendurdu: nedendurdu,
      settingsSvg: settingsSvg,
      isShift: true,
      isAuto: false,
      runType: "Vardiya",
      autoInterval: null,
      resetSvg: resetSvg,
      stopGearSvg: stopGearSvg,
      butonyetkiBilgisi: null,
      plcBuzzer: false,
      stopedGearSvg: stopedGearSvg,
      animationOptions: {
        animationData: animationData
      },
    };
  },
  async mounted() {
    this.butonbasmaYetkisi();
    await this.$store.dispatch("signalRStore/startPlcHub");
    await this.$store.dispatch("scadaBildirimStore/fetchScada");
    this.$store.dispatch("signalRStore/fetchPlcData");
    this.$store.dispatch("scadaBildirimStore/fetchJobOrders");
    if (this.getType == "plc") {
      this.$store.commit("scadaBildirimStore/resetUnitsProduced");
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
        .catch((err) => { });
    }

  },
  destroyed() {
    this.$store.dispatch("signalRStore/stopListeningPlc");
  },
  computed: {
    formattedBakiye() {
      const jobOrder = this.getJobOrder[0];
      const production = new Intl.NumberFormat("tr-TR").format(
        this.productionQuantity - this.getUnitsProduced
      )
      if (jobOrder) {

        if (jobOrder.CARPAN_MIKTAR > 1) {
          const erpUnit = new Intl.NumberFormat("tr-TR").format(Math.ceil(this.getUnitsProduced / jobOrder.CARPAN_MIKTAR))
          const erpBakiye = erpUnit - jobOrder.ERP_MIKTAR
          // eski hali
          // const erpBakiye = new Intl.NumberFormat("tr-TR").format(Math.ceil((this.productionQuantity - this.getUnitsProduced) / jobOrder.CARPAN_MIKTAR))
          return `${production} ${jobOrder.SCADA_BIRIM} <br /> ${erpBakiye} ${jobOrder.ERP_BIRIM}`;
        } else {
          return `${production} ${jobOrder.SCADA_BIRIM}`;
        }
      }
    },
    formattedUnitsProduced() {
      const jobOrder = this.getJobOrder[0];
      const production = new Intl.NumberFormat("tr-TR").format(this.getUnitsProduced)
      if (jobOrder) {

        if (jobOrder.CARPAN_MIKTAR > 1) {
          const erpUnit = new Intl.NumberFormat("tr-TR").format(Math.ceil(this.getUnitsProduced / jobOrder.CARPAN_MIKTAR))
          return `${production} ${jobOrder.SCADA_BIRIM} <br /> ${erpUnit} ${jobOrder.ERP_BIRIM}`;
        } else {
          return `${production} ${jobOrder.SCADA_BIRIM}`;
        }
      }
    },
    formattedJobOrder() {
      const jobOrder = this.getJobOrder[0];
      const production = new Intl.NumberFormat("tr-TR").format(this.productionQuantity);
      if (jobOrder) {
        if (jobOrder.CARPAN_MIKTAR > 1) {
          return `${production} ${jobOrder.SCADA_BIRIM} <br /> ${jobOrder.ERP_MIKTAR} ${jobOrder.ERP_BIRIM}`;
        } else {
          return `${production} ${jobOrder.SCADA_BIRIM}`;
        }
      }
    },
    getShadowColor() {
      return (statu) => {
        if (statu == 'U') {
          return '0px 0px 5px 1px green'
        }
        else if (statu == 'D') {
          return '0px 0px 5px 1px red'
        }
        else {
          return '0px 0px 5px 1px gray'
        }
      }
    },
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
      "getSebepKodAd",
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
      "getShiftUnitsProduced",
      "getShiftName",
      "getShiftTime",
      "getShiftTotalCycleTime",
      "getShiftStopTime",
      "getSelectedStandName",
      "getSelectedSection",
      "getPlcBuzzer",
      "getAllStands",
      "getOperatorNumber", "getFireList"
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

    sendFire() {
      const moment = require('moment');

      // Şimdiki zamanı al
      const now = moment();
      console.log('now :>> ', now);


      const formattedDate = now.format('YYYY-MM-DD HH:mm:ss.SSS') + '0000';
      this.$store.dispatch("scadaBildirimStore/sendFire", { tarih: formattedDate, sebep: this.selectedSebep, aciklama: this.fireDescription, miktar: this.updateFire })
      this.selectedSebep = ""
      this.fireDescription = ""
      this.updateFire = 0
      this.$store.dispatch("scadaBildirimStore/fetchFire")
    },
    addOperator() {
      const payload = {
        plcCode: this.getSelectedStand,
        OPERATOR_NUMBER: this.operatorCount,
      };
      this.$store.dispatch("signalRStore/addOperator", payload);
      notify("İşlem Başarılı", "success", 1000);
    },

    handleAnimation: function (anim) {
      this.anim = anim;
    },
    stop: function () {
      this.anim.stop();
    },
    getStandStats(tezgahKod) {

      return this.getAllStands.find((stand) => stand.tezgahKod == tezgahKod)

    },
    handleCheckboxChange(buzzer, event) {
      const isChecked = event.target.checked; // event, checkbox'ın true/false değerini taşır
      this.$store.dispatch("signalRStore/plcBuzzerTest", { buzzer: buzzer, checked: isChecked })
    },
    async butonbasmaYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then(cevapYetkisi => {
          var yetkiKontrol = cevapYetkisi.data.data;

          yetkiKontrol.forEach(or => {
            if (or.key == "ScadaAyarYetkiliKullanicilar") {
              if (or.value.includes(userData.email)) {
                this.butonyetkiBilgisi = "var";
              }
              if (or.value == userData.email) {
                this.butonyetkiBilgisi = "var";
              }
            }
          });
        });

      return;
    },
    resetJob() {
      this.$vs.dialog({
        type: 'confirm',
        color: 'danger',
        title: `Üretim Verileri Sıfırlanacak`,
        text: 'Üretim Verileri Sıfırlanacak Emin misiniz?',
        acceptText: "Sıfırla",
        accept: this.acceptAlert
      })
    },
    acceptAlert() {
      try {
        this.$store.dispatch("signalRStore/resetJob", { plcKod: this.getSelectedSection.PLC_KOD, tezgahKod: this.getSelectedStand })
        const payload = {
          barcode: "",
          plcCode: this.getSelectedStand,
          productionQuantity: "",
        };
        this.$store.commit("scadaBildirimStore/resetUnitsProduced")
        this.$store.dispatch("signalRStore/sendProductionQuantity", payload);
        this.productName = "";
        this.productCode = "";
        notify("İşlem Başarılı", "success", 1000);
      } catch (error) {
        notify("Bir Hata Oluştu", "danger", 1000);
      }
    },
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
          second: "00",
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
      this.$store.commit("scadaBildirimStore/setStand", selected);
      this.$store.commit("scadaBildirimStore/setSelectedSection", selected);
    },
    selectStand(selected) {
      this.$store.commit("scadaBildirimStore/setPlc", selected);
      this.$store.commit(
        "scadaBildirimStore/setSelectedStand",
        selected.TEZGAH_KOD
      );
      this.$store.dispatch("signalRStore/listenPlcOrder", selected.TEZGAH_KOD);
    },
    sendOperator(value) {
      // this.cycleTime = this.operatorPayload.cycleTime;
      // this.productionQuantity = this.operatorPayload.jobOrder;
      // this.productCode = this.operatorPayload.productCode;
      // this.productName = this.operatorPayload.product;
      this.$store.dispatch("signalRStore/sendProductionQuantity", {
        barcode: this.operatorPayload.value,
        productionQuantity: this.operatorPayload.jobOrder,
        plcCode: this.getSelectedStand,
        OPERATOR_NUMBER: value || this.operatorCount
      });
      this.$store.dispatch("signalRStore/sendCycleTime", {
        plcCode: this.getSelectedStand,
        cycleTime: this.operatorPayload.cycleTime,
      });
      this.operatorPayload = {}

      notify("İşlem Başarılı", "success", 1000);
    }
  },
  watch: {
    fireDialog(value) {
      if (value) {
        this.$store.dispatch("scadaBildirimStore/fetchFireSebep").then((res) => {
          console.log('res :>> ', res);
        }).catch((e) => {
          console.log('e :>> ', e);
        })
        this.$store.dispatch("scadaBildirimStore/fetchFire")
      }
    },
    settings(value) {
      if (value) {
        this.$store.dispatch("scadaBildirimStore/fetchPlcBuzzer")
      }
    },
    runType(value) {
      if (value == "Vardiya") {
        this.isShift = true;
      } else {
        this.isShift = false;
      }
    },
    isAuto(value) {
      if (value) {
        this.autoInterval = setInterval(() => {
          this.isShift = !this.isShift;
        }, 7000);
      } else {
        clearInterval(this.autoInterval);
        this.autoInterval = null;
        if (this.runType == "Vardiya") {
          this.isShift = true;
        } else {
          this.isShift = false;
        }
      }
    },
    getType(newValue) {
      if (newValue == "stop" || newValue == "productionMove") {
      } else if (newValue == "plc") {
        this.$store.commit("scadaBildirimStore/resetUnitsProduced");

      } else {
        this.productName = "";
        this.productCode = "";
        // Tick.DOM.destroy(this.$refs.tick);
        this.$store.commit("scadaBildirimStore/resetData");
        this.$store.commit("scadaBildirimStore/resetSelectedBarcode");
        this.$store.dispatch("signalRStore/stopListeningPlc");
      }
    },
    getUnitsProduced(newValue, oldValue) {
      // if (this._tick) {
      //   this._tick.value = newValue;
      // }
    },
    getSelectedBarcode(newValue, oldValue) {
      if (newValue !== oldValue && newValue !== "0" && newValue !== "") {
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
          .catch((err) => { });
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
              this.barcodeCode = "";
              // this.cycleTime = response.cycleTime;
              // this.productionQuantity = response.jobOrder;
              // this.productCode = response.productCode;
              // this.productName = response.product;
              this.barcodePopup = false;
              this.operatorPayload = {
                productCode: response.productCode,
                productName: response.product,
                cycleTime: response.cycleTime,
                jobOrder: response.jobOrder,
                value: value
              }
              this.operatorDialog = true
              // this.checkOperator(payload)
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
  box-sizing: border-box;
  font-size: 0.7vw;
  white-space: nowrap;
}

/* table > tr > td :first-child {
  color: #333232;
} */
/* tr td:last-child {
  font-weight: bold;
} */
.tableFire table tr:first-child {
  font-weight: bold;
}

.tableFire table tr td {
  padding: 5px 0px;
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
  white-space: nowrap;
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

.cardSquare:first-child>div:first-child {
  border-radius: 15px 5px 5px 5px;
}

.cardSquare:first-child>div:last-child {
  border-radius: 5px 15px 5px 5px;
}

.cardSquare:nth-child(2)>div:first-child {
  border-radius: 5px 5px 5px 15px;
}

.cardSquare:nth-child(2)>div:last-child {
  border-radius: 5px 5px 15px 5px;
}

.cardSquare>div {
  /* margin: 5px; */
  background-color: rgb(58 103 130);
  border-radius: 5px;
}


.timeRow2>div:nth-child(1),
.timeRow>div:nth-child(2),
.timeRow>div:nth-child(4),
.timeRow>div:nth-child(6) {
  font-size: calc(2.7vw + 30px);
}

.timeRow2>div:nth-child(2),
.timeRow>div:nth-child(1),
.timeRow>div:nth-child(3),
.timeRow>div:nth-child(5),
.timeRow>div:nth-child(7) {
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
  filter: invert(76%) sepia(100%) saturate(10000%) hue-rotate(90deg) drop-shadow(0 0 10px green);
}

.tick {
  /* font-size: 100px; */
  font-size: calc(3vw);
}

.list-enter-active {
  transition: all 0.5s linear;
}

.list-leave-active {
  transition: all 0.1s linear;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.onCard:hover {
  box-shadow: 0px -1px 4px 5px lightblue !important;
}

.shiftFade-enter-active,
.shiftFade-leave-active {
  transition: opacity 0.5s ease;
}

.shiftFade-enter,
.shiftFade-leave-to {
  opacity: 0;
}
</style>
