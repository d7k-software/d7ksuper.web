getRaporDatabo<template>
  <div style="min-height:50vh ;">
    <div class="flex w-full mb-2 p-2 scadaRapor" style="background-color:#fbfbfb;">
      <div class="flex flex-row gap-x-2 w-11/12 items-end">
        <vs-button @click="generatePDF" color="danger" type="gradient" class="w-1/12 self-end">PDF Oluştur</vs-button>
        <Datepicker input-class="" text-format="short" placeholder="Başlangıç Tarihi Seç" show-clear-button
          :date-format="{
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          }" v-model="startDate" />
        <vs-select autocomplete class="w-2/12" placeholder="Başlangıç Vardiyası Seç" v-model="startShift">
          <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in vardiyaList" />
        </vs-select>
        <Datepicker input-class="" text-format="short" placeholder="Bitiş Tarihi Seç" show-clear-button :date-format="{
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }" v-model="endDate" />
        <vs-select autocomplete class="w-1/12" placeholder="Bitiş Vardiyası Seç" v-model="endShift">
          <vs-select-item :key="index" :value="item" :text="item.AD" v-for="item, index in vardiyaList" />
        </vs-select>
        <vs-select autocomplete class="w-1/12" placeholder="Bölüm Seç" v-model="selectedSection">
          <vs-select-item :key="index" :value="item" :text="item.BOLUM" v-for="item, index in sectionList" />
        </vs-select>
        <vs-select autocomplete class="w-1/12" placeholder="Tezgah Seç" v-model="selectedStand"
          v-if="standList.length > 0">
          <vs-select-item :key="index" :value="item" :text="item.TEZGAH_AD" v-for="item, index in standList" />
        </vs-select>
      </div>
      <div class="flex items-end w-1/12 justify-end">
        <vs-button @click="listele" :color="'#8652FF'" :gradient-color-secondary="'#3EC9D6'" type="gradient"
          icon-pack="feather" icon="icon-list">
          Listele
        </vs-button>
      </div>
    </div>

    <div ref="pdfContent" class="flex flex-col p-2 pl-4" id="table1" v-if="workList">

      <div class="w-full flex justify-between px-8" style="font-size: 12px; color: black; font-weight: 700"
        v-if="getCustomer">
        <div>
          <img :src="getCustomer.logoUrl" alt="logo" width="200" height="50" crossOrigin="185.92.2.89:443">
        </div>
        <div class="flex flex-col text-center">
          <span style="font-size: 16px">
            {{ getCustomer.description.split(" ").slice(0, 2).join(" ") }} - Oyuncak Tezgahı
          </span>
          <span style="font-size:11px;font-weight: normal;">{{ formattedDate }} </span>
        </div>
        <div class="text-right">
          <img :src="scadaLogo" alt="logo" height="40" crossOrigin="185.92.2.89:443">
          <span style="font-size:11px;font-weight: normal;"> Yazdırma Tarihi : {{ formattedDate }} </span>
        </div>
      </div>
      <div class="flex flex-row mb-2 mx-8" style="background-color: #fbfbfb;">
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="oee.chartOptions" :series="oee.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kullanilabilirlik.chartOptions" :series="kullanilabilirlik.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kalite.chartOptions" :series="kalite.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="performans.chartOptions" :series="performans.series"></vue-apex-charts>
        <vue-apex-charts type="radialBar" height="280" width="280" class="w-1/5 flex justify-center"
          :options="kayip.chartOptions" :series="kayip.series"></vue-apex-charts>
      </div>
      <div class="flex px-8">
        <table class="listTable pl-3">
          <tbody>
            <tr>
              <td rowspan="12" class="cellStyle" style="
                  font-weight: 600;
                  color: white;
                  background-color: rgb(227 226 226) !important;
                ">
                <div class="w-full flex justify-center items-center">
                  <div class="vertical-text">Analizler</div>
                </div>
                <div class="spanStyle">Analizler</div>
              </td>
              <td>Toplam Çalışma Zamanı</td>
              <td colspan="2" class="text-right brn">{{ workList.toplamCalismaZamani.toLocaleString('tr-TR')
                }}
              </td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Planlı Duruşlar</td>
              <td colspan="2" class="text-right brn">{{ workList.planliDuruslar.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Plansız Duruşlar</td>
              <td colspan="2" class="text-right brn">{{ workList.plansizDuruslar.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Toplam Duruş</td>
              <td colspan="2" class="text-right brn">{{ workList.toplamDurus.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Net Çalışma Süresi</td>
              <td colspan="2" class="text-right brn">{{ workList.netCalismaSuresi }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Toplam Üretim</td>
              <td colspan="2" class="text-right brn">{{ workList.toplamUretim.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Net Üretim</td>
              <td colspan="2" class="text-right brn">{{ workList.netUretim.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Planlanan Üretim</td>
              <td colspan="2" class="text-right brn">{{ workList.planlananUretim.toLocaleString('tr-TR') }}</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td colspan="2" class="text-right brn">{{ workList.kullanilabilirlik }}</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td colspan="2" class="text-right brn">{{ workList.kalite }}</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>Performans</td>
              <td colspan="2" class="text-right brn">{{ this.workList.performans }}</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>OEE</td>
              <td colspan="2" class="text-right brn">{{ this.workList.oee }}</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td colspan="5" height="10" style="background-color: white; border-left: none"></td>
            </tr>
            <tr>
              <td rowspan="7" class="cellStyle" style="
                  color: white;
                  font-weight: 600;
                  background: #38b000;
                ">
                <div class="w-full flex justify-center items-center">
                  <div class="vertical-text">Planlı Duruş</div>
                </div>
                <div class="spanStyle">Planlı Duruş</div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>Vardiya Yok</td>
              <td class="text-right brn">{{ workList.vardiyaYokYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.vardiyaYokSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Hazırlık</td>
              <td class="text-right brn">{{ workList.hazirlikYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.hazirlikSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Yemek Molası</td>
              <td class="text-right brn">{{ workList.yemekMolasiYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.yemekMolasiSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Bobin Değişimi</td>
              <td class="text-right brn">{{ workList.bobinDegisimiYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.bobinDegisimiSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Ürün Değişimi</td>
              <td class="text-right brn">{{ workList.urunDegisimiYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.urunDegisimiSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Temizlik</td>
              <td class="text-right brn">{{ workList.temizlikYuzde }}</td>
              <td class="bln">%</td>
              <td class="text-right brn">{{ workList.temizlikSure }}</td>
              <td class="bln">dk</td>
            </tr>
            <tr>
              <td colspan="6" height="10" style="background-color: white; border-left: none"></td>
            </tr>
            <tr>
              <td rowspan="5" class="cellStyle" style="
                  font-weight: 600;
                  color: white;
                  background-color: #787676;
                  height: 100px;
                ">
                <div class="w-full flex justify-center items-center">
                  <div class="vertical-text">Plansız Duruş</div>
                </div>
                <div class="spanStyle">Plansız Duruş</div>
              </td>
            </tr>
            <tr>
              <td class="cell-gray">Bobin Kayması</td>
              <td class="cell-gray text-right brn">{{ workList.bobinKaymasiYuzde }}</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">{{ workList.bobinKaymasiSure }}</td>
              <td class="cell-gray bln">dk</td>
            </tr>
            <tr>
              <td class="cell-gray">Kaşık Makine Arızası</td>
              <td class="cell-gray text-right brn">{{ workList.kasikMakineArizasi1Yuzde }}</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">{{ workList.kasikMakineArizasi1Sure }}</td>
              <td class="cell-gray bln">dk</td>
            </tr>
            <tr>
              <td class="cell-gray">Kaşık Makine Arızası</td>
              <td class="cell-gray text-right brn">0,29</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">4</td>
              <td class="cell-gray bln">dk</td>
            </tr>
            <tr>
              <td class="cell-gray">Kaşık Makine Arızası</td>
              <td class="cell-gray text-right brn">0,29</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">4</td>
              <td class="cell-gray bln">dk</td>
            </tr>
          </tbody>
        </table>
        <div class="flex flex-col justify-between w-full items-center text-center"
          style="font-size: 25px; background-color: #f8f8f8">
          <div class="flex flex-row w-9/12 justify-between px-4 pt-6 gap-x-2">
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Net Üretim </span>
              <span> {{ workList.netUretim.toLocaleString('tr-TR') }} </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Toplam Üretim </span>
              <span> {{ workList.toplamUretim.toLocaleString('tr-TR') }} </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Planlanan Üretim </span>
              <span> {{ workList.planlananUretim.toLocaleString('tr-TR') }} </span>
            </div>
          </div>
          <div class="w-full px-2">
            <vue-apex-charts type="bar" height="450" :options="verticalGraph.chartOptions"
              :series="verticalGraph.series"></vue-apex-charts>
          </div>
        </div>
      </div>
    </div>
    <div ref="pdfContent2" class="flex flex-col p-2 pl-4" id="table2" style="min-height: 1000px;" v-if="workList">
      <div class="w-full flex justify-between px-8 mb-2" style="font-size: 12px; color: black; font-weight: 700"
        v-if="getCustomer">
        <div>
          <img :src="getCustomer.logoUrl" alt="logo" width="200" height="50" crossOrigin="185.92.2.89:443">
        </div>
        <div class="flex flex-col text-center">
          <span style="font-size: 16px">
            {{ getCustomer.description.split(" ").slice(0, 2).join(" ") }} - Oyuncak Tezgahı
          </span>
          <span style="font-size:11px;font-weight: normal;">26.11.2024 </span>
        </div>
        <div class="text-right">
          <img :src="scadaLogo" alt="logo" height="40" crossOrigin="185.92.2.89:443">
          <span style="font-size:11px;font-weight: normal;"> Yazdırma Tarihi : 26.11.2024 </span>
        </div>
      </div>
      <div class="w-full px-8">
        <table class="w-full mb-2">
          <tbody>
            <tr>
              <td></td>
              <td>Toplam</td>
              <td>Ocak</td>
              <td>Şubat</td>
              <td>Mart</td>
              <td>Nisan</td>
              <td>Mayıs</td>
              <td>Haziran</td>
              <td>Temmuz</td>
              <td>Ağustos</td>
              <td>Eylül</td>
              <td>Ekim</td>
              <td>Kasım</td>
              <td>Aralık</td>
            </tr>
            <tr>
              <td>Üretim</td>
              <td>{{ workList.uretim_toplam.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay1.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay2.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay3.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay4.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay5.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay6.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay7.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay8.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay9.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay10.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay11.toLocaleString('tr-TR') }}</td>
              <td>{{ workList.uretim_ay12.toLocaleString('tr-TR') }}</td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td>{{ workList.Kullanilabilirlik_toplam }}</td>
              <td>{{ workList.Kullanilabilirlik_ay1 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay2 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay3 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay4 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay5 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay6 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay7 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay8 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay9 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay10 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay11 }}</td>
              <td>{{ workList.Kullanilabilirlik_ay12 }}</td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td>{{ workList.Kalite_toplam }}</td>
              <td>{{ workList.Kalite_ay1 }}</td>
              <td>{{ workList.Kalite_ay2 }}</td>
              <td>{{ workList.Kalite_ay3 }}</td>
              <td>{{ workList.Kalite_ay4 }}</td>
              <td>{{ workList.Kalite_ay5 }}</td>
              <td>{{ workList.Kalite_ay6 }}</td>
              <td>{{ workList.Kalite_ay7 }}</td>
              <td>{{ workList.Kalite_ay8 }}</td>
              <td>{{ workList.Kalite_ay9 }}</td>
              <td>{{ workList.Kalite_ay10 }}</td>
              <td>{{ workList.Kalite_ay11 }}</td>
              <td>{{ workList.Kalite_ay12 }}</td>
            </tr>
            <tr>
              <td>Performans</td>
              <td>{{ workList.Performans_toplam }}</td>
              <td>{{ workList.Performans_ay1 }}</td>
              <td>{{ workList.Performans_ay2 }}</td>
              <td>{{ workList.Performans_ay3 }}</td>
              <td>{{ workList.Performans_ay4 }}</td>
              <td>{{ workList.Performans_ay5 }}</td>
              <td>{{ workList.Performans_ay6 }}</td>
              <td>{{ workList.Performans_ay7 }}</td>
              <td>{{ workList.Performans_ay8 }}</td>
              <td>{{ workList.Performans_ay9 }}</td>
              <td>{{ workList.Performans_ay10 }}</td>
              <td>{{ workList.Performans_ay11 }}</td>
              <td>{{ workList.Performans_ay12 }}</td>
            </tr>
            <tr>
              <td>Hedef OEE min</td>
              <td>{{ workList.Hedef_OEE_min_toplam }}</td>
              <td>{{ workList.Hedef_OEE_min_ay1 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay2 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay3 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay4 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay5 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay6 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay7 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay8 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay9 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay10 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay11 }}</td>
              <td>{{ workList.Hedef_OEE_min_ay12 }}</td>
            </tr>
            <tr>
              <td>Hedef OEE max</td>
              <td>{{ workList.Hedef_OEE_max_toplam }}</td>
              <td>{{ workList.Hedef_OEE_max_ay1 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay2 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay3 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay4 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay5 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay6 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay7 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay8 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay9 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay10 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay11 }}</td>
              <td>{{ workList.Hedef_OEE_max_ay12 }}</td>
            </tr>
            <tr>
              <td>OEE</td>
              <td>{{ workList.OEE_toplam }}</td>
              <td>{{ workList.OEE_ay1 }}</td>
              <td>{{ workList.OEE_ay2 }}</td>
              <td>{{ workList.OEE_ay3 }}</td>
              <td>{{ workList.OEE_ay4 }}</td>
              <td>{{ workList.OEE_ay5 }}</td>
              <td>{{ workList.OEE_ay6 }}</td>
              <td>{{ workList.OEE_ay7 }}</td>
              <td>{{ workList.OEE_ay8 }}</td>
              <td>{{ workList.OEE_ay9 }}</td>
              <td>{{ workList.OEE_ay10 }}</td>
              <td>{{ workList.OEE_ay11 }}</td>
              <td>{{ workList.OEE_ay12 }}</td>
            </tr>
          </tbody>
        </table>
        <div style="background-color: rgb(251, 251, 251);">

          <vue-apex-charts type="bar" height="350" :options="monthGraph.chartOptions"
            :series="monthGraph.series"></vue-apex-charts>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import VueApexCharts from "vue-apexcharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import logo from "@/assets/images/logo.png";
import scadaLogo from "@/assets/images/scadalogo.png"
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import moment from "moment";

export default {
  components: {
    VueApexCharts,
    logo,
    scadaLogo,
    moment,
    Datepicker: VueDatepickerUi,
  },
  data() {
    return {
      selectedStand: null,
      startDate: null,
      endDate: null,
      startShift: null,
      endShift: null,
      selectedSection: null,
      formattedDate: moment().format("DD.MM.YYYY"),
      scadaLogo: scadaLogo,
      base64Image: null,
      logo: logo,
      oee: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#1b9113"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "23px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#1b9113"],
              stops: [0, 100],
            },
          },
          labels: ["OEE"],
        },
      },
      kullanilabilirlik: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "18px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          labels: ["Kullanılabilirlik"],
        },
      },
      kalite: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "23px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          labels: ["Kalite"],
        },
      },
      performans: {
        series: [0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          colors: ["#20E647"],
          plotOptions: {
            radialBar: {
              hollow: {
                margin: 0,
                size: "50%",
                background: "#f8f8f8",
              },
              track: {
                dropShadow: {
                  enabled: true,
                  top: 2,
                  left: 0,
                  blur: 4,
                  opacity: 0.15,
                },
              },
              dataLabels: {
                name: {
                  offsetY: -10,
                  color: "#212121",
                  fontSize: "20px",
                  fontWeight: "bold",
                },
                value: {
                  color: "#212121",
                  fontSize: "20px",
                  show: true,
                },
              },
            },
          },
          fill: {
            type: "gradient",
            gradient: {
              shade: "dark",
              type: "vertical",
              gradientToColors: ["#87D4F9"],
              stops: [0, 100],
            },
          },
          labels: ["Performans"],
        },
      },
      kayip: {
        series: [0, 0, 0],
        chartOptions: {
          chart: {
            height: 280,
            type: "radialBar",
          },
          plotOptions: {
            radialBar: {
              offsetY: 0,
              startAngle: 0,
              endAngle: 270,
              hollow: {
                margin: 5,
                size: "30%",
                background: "transparent",
                image: undefined,
              },
              dataLabels: {
                name: {
                  show: false,
                },
                value: {
                  show: false,
                },
              },
              barLabels: {
                enabled: true,
                useSeriesColors: true,
                offsetX: -8,
                fontSize: "10px",
                formatter: function (seriesName, opts) {
                  return (
                    seriesName + ":  " + opts.w.globals.series[opts.seriesIndex]
                  );
                },
              },
            },
          },
          colors: ["#1ab7ea", "#0084ff", "#39539E"],
          labels: ["Planlı Duruşlar", "Plansız Duruşlar", "Net Çalışma Süresi"],
          responsive: [
            {
              breakpoint: 480,
              options: {
                legend: {
                  show: false,
                },
              },
            },
          ],
        },
      },
      verticalGraph: {
        series: [
          {
            data: [0, 0, 0, 0, 0, 0, 0, 0],
          },
        ],
        chartOptions: {
          chart: {
            type: "bar",
            height: 350,
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              borderRadius: 4,
              borderRadiusApplication: "end",
              horizontal: true,
            },
          },
          colors: ["#20E647"],
          dataLabels: {
            enabled: true,
            style: {
              colors: ["black"],
            },
            offsetX: 40, // Grafiğin üstüne yerleştirmek için pozisyonu ayarlayın
            formatter: function (val) {
              return val; // Veri etiketini olduğu gibi gösterir
            },
          },
          xaxis: {
            categories: [
              "Vardiya Yok",
              "Hazırlık",
              "Yemek Molası",
              "Bobin Değişimi",
              "Ürün Değişimi",
              "Temizlik",
              "Bobin Kayması",
              "Kaşık Makine Arıza",
            ],
          },
          yaxis: {
            labels: {
              style: {
                fontSize: "14px",
                fontWeight: "bold",
                colors: ["#000000"],
              },
            },
          },
        },
      },
      monthGraph: {
        series: [{
          name: 'OEE',
          data: [15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }, {
          name: 'Kullanılabilirlik',
          data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }, {
          name: 'Performans',
          data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }, {
          name: 'Kalite',
          data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }],
        chartOptions: {
          chart: {
            type: 'bar',
            height: 350,
            toolbar: {
              show: false,
            },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: '70%',
              borderRadiusApplication: 'end'
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ['white'] // Etiketlerin rengini ayarla
            },
            formatter: function (val) {
              return val; // Etiket içeriğini özelleştir
            }
          },
          stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
          },
          xaxis: {
            categories: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
          },
          yaxis: {
            title: {
              text: '2023'
            }
          },
          fill: {
            opacity: 1
          },
          colors: ['#C15146', '#FEBE2A', '#03BDAE', '#0277BD']
          ,
          tooltip: {
            y: {
              formatter: function (val) {
                return "$ " + val + " thousands"
              }
            }
          }
        },


      },
    };
  },
  computed: {
    ...mapGetters("signalRStore", ["getCustomer"]),
    ...mapGetters("scadaRaporStore", {
      workList: "getRaporData",
      vardiyaList: "getVardiyaList",
    }),
    ...mapGetters("scadaBildirimStore", {
      sectionList: "getSection",
      standList: "getStand"
    }),
  },
  methods: {
    async generatePDF() {
      const content1 = this.$refs.pdfContent;  // İlk div
      const content2 = this.$refs.pdfContent2; // İkinci div

      try {

        const canvas1 = await html2canvas(content1, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData1 = canvas1.toDataURL("image/png");

        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgWidth = pageWidth;
        const imgHeight = (canvas1.height * pageWidth) / canvas1.width;

        pdf.addImage(imgData1, "PNG", 0, 0, imgWidth, imgHeight);

        pdf.addPage();

        const canvas2 = await html2canvas(content2, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData2 = canvas2.toDataURL("image/png");

        pdf.addImage(imgData2, "PNG", 0, 0, imgWidth, imgHeight);

        pdf.save("chart.pdf");

      } catch (error) {
        console.error("PDF oluşturulurken hata:", error);
      }
    },
    async listele() {
      const startDate = this.startDate;
      const startShift = this.startShift.SAAT;
      const tarihEEkle = this.startShift.TARIH_E_EKLE; // Saat ekleme değeri

      const formattedDate = moment(startDate)
        .set({
          hour: parseInt(startShift.split(":")[0], 10),
          minute: parseInt(startShift.split(":")[1], 10),
        })
        .add(tarihEEkle, "hours") // Saat ekleme işlemi
        .format("DD/MM/YYYY HH:mm");

      console.log(formattedDate);

      console.log(formattedDate);

      // await this.$store.dispatch("scadaRaporStore/fetchRaporData", {
      //   startDate: this.startDate,
      //   endDate: this.endDate,
      //   startShift: this.startShift,
      //   endShift: this.endShift,
      //   selectedStand: this.selectedStand,
      // });
      // this.kalite.series = [this.workList.kalite];
      // this.kullanilabilirlik.series = [this.workList.kullanilabilirlik]
      // this.kayip.series = [this.workList.planliDuruslar, this.workList.plansizDuruslar, this.workList.netCalismaSuresi]
      // this.oee.series = [this.workList.oee]
      // this.performans.series = [this.workList.performans]
      // this.verticalGraph.series = [{
      //   data: [
      //     this.workList.vardiyaYokYuzde,
      //     this.workList.hazirlikYuzde,
      //     this.workList.yemekMolasiYuzde,
      //     this.workList.bobinDegisimiYuzde,
      //     this.workList.urunDegisimiYuzde,
      //     this.workList.temizlikYuzde,
      //     this.workList.bobinKaymasiYuzde,
      //     this.workList.kasikMakineArizasi1Yuzde
      //   ]
      // }]

      // this.monthGraph.series = [
      //   {
      //     name: 'OEE',
      //     data: [
      //       this.workList.OEE_ay1,
      //       this.workList.OEE_ay2,
      //       this.workList.OEE_ay3,
      //       this.workList.OEE_ay4,
      //       this.workList.OEE_ay5,
      //       this.workList.OEE_ay6,
      //       this.workList.OEE_ay7,
      //       this.workList.OEE_ay8,
      //       this.workList.OEE_ay9,
      //       this.workList.OEE_ay10,
      //       this.workList.OEE_ay11,
      //       this.workList.OEE_ay12,]
      //   },
      //   {
      //     name: 'Kullanılabilirlik',
      //     data: [
      //       this.workList.Kullanilabilirlik_ay1,
      //       this.workList.Kullanilabilirlik_ay2,
      //       this.workList.Kullanilabilirlik_ay3,
      //       this.workList.Kullanilabilirlik_ay4,
      //       this.workList.Kullanilabilirlik_ay5,
      //       this.workList.Kullanilabilirlik_ay6,
      //       this.workList.Kullanilabilirlik_ay7,
      //       this.workList.Kullanilabilirlik_ay8,
      //       this.workList.Kullanilabilirlik_ay9,
      //       this.workList.Kullanilabilirlik_ay10,
      //       this.workList.Kullanilabilirlik_ay11,
      //       this.workList.Kullanilabilirlik_ay12,
      //     ]
      //   },
      //   {
      //     name: 'Performans',
      //     data: [
      //       this.workList.Performans_ay1,
      //       this.workList.Performans_ay2,
      //       this.workList.Performans_ay3,
      //       this.workList.Performans_ay4,
      //       this.workList.Performans_ay5,
      //       this.workList.Performans_ay6,
      //       this.workList.Performans_ay7,
      //       this.workList.Performans_ay8,
      //       this.workList.Performans_ay9,
      //       this.workList.Performans_ay10,
      //       this.workList.Performans_ay11,
      //       this.workList.Performans_ay12,
      //     ]
      //   },
      //   {
      //     name: 'Kalite',
      //     data: [
      //       this.workList.Kalite_ay1,
      //       this.workList.Kalite_ay2,
      //       this.workList.Kalite_ay3,
      //       this.workList.Kalite_ay4,
      //       this.workList.Kalite_ay5,
      //       this.workList.Kalite_ay6,
      //       this.workList.Kalite_ay7,
      //       this.workList.Kalite_ay8,
      //       this.workList.Kalite_ay9,
      //       this.workList.Kalite_ay10,
      //       this.workList.Kalite_ay11,
      //       this.workList.Kalite_ay12,
      //     ]
      //   },
      // ]
    }
  },
  async mounted() {
    // await this.$store.dispatch("scadaRaporStore/fetchRaporData")
    await this.$store.dispatch("scadaRaporStore/fetchScadaVardiya")
    await this.$store.dispatch("scadaBildirimStore/fetchScada")
    this.kalite.series = [this.workList.kalite];
    this.kullanilabilirlik.series = [this.workList.kullanilabilirlik]
    this.kayip.series = [this.workList.planliDuruslar, this.workList.plansizDuruslar, this.workList.netCalismaSuresi]
    this.oee.series = [this.workList.oee]
    this.performans.series = [this.workList.performans]
    this.verticalGraph.series = [{
      data: [
        this.workList.vardiyaYokYuzde,
        this.workList.hazirlikYuzde,
        this.workList.yemekMolasiYuzde,
        this.workList.bobinDegisimiYuzde,
        this.workList.urunDegisimiYuzde,
        this.workList.temizlikYuzde,
        this.workList.bobinKaymasiYuzde,
        this.workList.kasikMakineArizasi1Yuzde
      ]
    }]

    this.monthGraph.series = [
      {
        name: 'OEE',
        data: [
          this.workList.OEE_ay1,
          this.workList.OEE_ay2,
          this.workList.OEE_ay3,
          this.workList.OEE_ay4,
          this.workList.OEE_ay5,
          this.workList.OEE_ay6,
          this.workList.OEE_ay7,
          this.workList.OEE_ay8,
          this.workList.OEE_ay9,
          this.workList.OEE_ay10,
          this.workList.OEE_ay11,
          this.workList.OEE_ay12,]
      },
      {
        name: 'Kullanılabilirlik',
        data: [
          this.workList.Kullanilabilirlik_ay1,
          this.workList.Kullanilabilirlik_ay2,
          this.workList.Kullanilabilirlik_ay3,
          this.workList.Kullanilabilirlik_ay4,
          this.workList.Kullanilabilirlik_ay5,
          this.workList.Kullanilabilirlik_ay6,
          this.workList.Kullanilabilirlik_ay7,
          this.workList.Kullanilabilirlik_ay8,
          this.workList.Kullanilabilirlik_ay9,
          this.workList.Kullanilabilirlik_ay10,
          this.workList.Kullanilabilirlik_ay11,
          this.workList.Kullanilabilirlik_ay12,
        ]
      },
      {
        name: 'Performans',
        data: [
          this.workList.Performans_ay1,
          this.workList.Performans_ay2,
          this.workList.Performans_ay3,
          this.workList.Performans_ay4,
          this.workList.Performans_ay5,
          this.workList.Performans_ay6,
          this.workList.Performans_ay7,
          this.workList.Performans_ay8,
          this.workList.Performans_ay9,
          this.workList.Performans_ay10,
          this.workList.Performans_ay11,
          this.workList.Performans_ay12,
        ]
      },
      {
        name: 'Kalite',
        data: [
          this.workList.Kalite_ay1,
          this.workList.Kalite_ay2,
          this.workList.Kalite_ay3,
          this.workList.Kalite_ay4,
          this.workList.Kalite_ay5,
          this.workList.Kalite_ay6,
          this.workList.Kalite_ay7,
          this.workList.Kalite_ay8,
          this.workList.Kalite_ay9,
          this.workList.Kalite_ay10,
          this.workList.Kalite_ay11,
          this.workList.Kalite_ay12,
        ]
      },
    ]
  },
  watch: {
    selectedSection(value) {
      if (value) {
        this.selectedStand = null
        this.$store.commit("scadaBildirimStore/resetStand")
        this.$store.commit("scadaBildirimStore/setStand", value);
        this.$store.commit("scadaBildirimStore/setSelectedSection", value);
      }
    }
  }

};
</script>
<style scoped>
#table2 {
  border-collapse: collapse;
}

#table2 table tr:first-child td {
  background-color: #808080;
  color: white;
  font-weight: 800;
  text-align: center;

}

#table2 table tr:not(:first-child) td {
  background-color: #f2f2f2;
  text-align: center;
}

#table2 table tr td:first-child {
  padding-left: 5px;
  text-align: left;
  font-weight: 500;
}

#table2 table tr td {
  padding: 4px 2px;
  color: black;
  border: 1px solid white
}

.cell-gray {
  background-color: rgb(227, 226, 226);
  color: #252525;
}

.brn {
  border-right: none !important;
  padding-left: 5px;
}

.bln {
  border-left: none !important;
  padding-right: 5px;
}



.listTable tr td:not([rowspan]):first-child {
  padding: 3px 50px 3px 10px;
}

.listTable tr td:not([rowspan]):not(:first-child) {
  padding-top: 3px;
  padding-bottom: 3px;
}

.listTable {
  border-collapse: collapse;
  font-family: Arial, sans-serif;
  font-size: 14px;
}

/* .listTable tr:nth-child(even) td {
  background-color: #fbebbf;
} */

/* 1-5 arasındaki satırlar */
.listTable tr:nth-child(-n + 5) td {
  background-color: rgb(245, 245, 245) !important;
}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n + 6):nth-child(-n + 9) td {
  background-color: rgb(245, 245, 245) !important;
}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n + 10):nth-child(-n + 12) td {
  background-color: rgb(245, 245, 245) !important;
}

.listTable tr:nth-child(-n + 1) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

/* 6-9 arasındaki satırlar */
.listTable tr:nth-child(n + 2):nth-child(-n + 5) td {
  color: rgb(37, 37, 37) !important;
}

.listTable tr:nth-child(n + 6):nth-child(-n + 7) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

.listTable tr:nth-child(n + 8):nth-child(-n + 9) td {
  color: rgb(37, 37, 37) !important;
}

/* 10-12 arasındaki satırlar */
.listTable tr:nth-child(n + 10):nth-child(-n + 12) td {
  color: rgb(38, 38, 104) !important;
  font-weight: 600;
}

.listTable th,
.listTable td {
  text-align: left;
  border: 1px solid #dee2e6;
}

.listTable th {
  background-color: #343a40;
  color: #ffffff;
  text-transform: uppercase;
  font-weight: bold;
}

.listTable td {
  white-space: nowrap;
}

.greenPlanned td {
  background: #f2ffdc !important;
  color: #696866 !important;
}

.planned2 td {
  color: white;
  background-color: #97ae6c !important;
}

.rightScreen {
  font-size: 15px;
  padding: 0px 10px;
  color: white;
  margin-bottom: 22px;
  background-color: #216e84;
}

.rightScreen span:first-child {
  font-weight: 600;
}

.rotatedText {
  transform: rotate(-90deg);
  /* Saat yönünün tersine 90 derece döndür */
  transform-origin: left top;
  /* Dönüşün başladığı noktayı belirler */
  display: inline-block;
  /* Transform uygulanabilir hale getirir */
}

.vertical-text {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  text-align: center;
  transform: rotate(-180deg);
  visibility: hidden;
}

.cellStyle {
  /* writing-mode: vertical-rl;
transform: rotate(180deg); */
  white-space: normal;
  vertical-align: middle;
}

.spanStyle {
  margin: 0px -30px 20% -30px;
  transform-origin: left;
  transform: translate(50%, 50%) rotate(-90deg);
  display: block;
}

#table1 table tr td {
  border: 1px solid white !important;
}
</style>
<style>
.scadaRapor input {
  height: 43px !important;
  border: 1px solid rgba(0, 0, 0, 0.2) !important;
}
</style>
