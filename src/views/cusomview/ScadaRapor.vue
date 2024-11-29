<template>
  <div>
    <vs-button @click="generatePDF" class="w-full" color="danger" type="gradient">PDF Oluştur</vs-button>

    <div ref="pdfContent" class="flex flex-col p-2 pl-4" id="table1">

      <div class="w-full flex justify-between px-8" style="font-size: 12px; color: black; font-weight: 700">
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
<<<<<<< Updated upstream
      <div class="flex flex-row mb-2 mx-8" style="background-color: #fbfbfb;">
=======
      <div class="w-full flex justify-between" style="font-size: 12px; color: black; font-weight: 700">
        <span> Tarih : 26.11.2024 </span>
        <span style="font-size: 16px">
          {{ getCustomer.description }} Scada Raporu
        </span>
        <span> Yazdırma Tarihi : 26.11.2024 </span>
      </div>
      <div class="flex flex-row mb-2">
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
              <td colspan="2" class="text-right brn">1,440</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Planlı Duruşlar</td>
              <td colspan="2" class="text-right brn">1,078</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Plansız Duruşlar</td>
              <td colspan="2" class="text-right brn">14</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Toplam Duruş</td>
              <td colspan="2" class="text-right brn">1,092</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Net Çalışma Süresi</td>
              <td colspan="2" class="text-right brn">348</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Toplam Üretim</td>
              <td colspan="2" class="text-right brn">49,908</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Net Üretim</td>
              <td colspan="2" class="text-right brn">49,908</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Planlanan Üretim</td>
              <td colspan="2" class="text-right brn">54,307</td>
              <td colspan="2" class="bln"></td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td colspan="2" class="text-right brn">96,18</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td colspan="2" class="text-right brn">100,00</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>Performans</td>
              <td colspan="2" class="text-right brn">91,90</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td>OEE</td>
              <td colspan="2" class="text-right brn">88,39</td>
              <td colspan="2" class="bln">%</td>
            </tr>
            <tr>
              <td colspan="5" height="10" style="background-color: white; border-left: none"></td>
=======

              <td colspan="2">1,440</td>
            </tr>
            <tr>
              <td>Planlı Duruşlar</td>

              <td colspan="2">1,078</td>
            </tr>
            <tr>
              <td>Plansız Duruşlar</td>

              <td colspan="2">14</td>
            </tr>
            <tr>
              <td>Toplam Duruş</td>
              <td colspan="2">1,092</td>
            </tr>
            <tr>
              <td>Net Çalışma Süresi</td>
              <td colspan="2">348</td>
            </tr>
            <tr>
              <td>Toplam Üretim</td>
              <td colspan="2">49,908</td>
            </tr>
            <tr>
              <td>Net Üretim</td>
              <td colspan="2">49,908</td>
            </tr>
            <tr>
              <td>Planlanan Üretim</td>
              <td colspan="2">54,307</td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 96,18 </span>
                  <span> % </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 100,00 </span>
                  <span> % </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>Performans</td>
              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 91,90 </span>
                  <span> % </span>
                </div>
              </td>
            </tr>
            <tr>
              <td>OEE</td>
              <td colspan="2">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 88,39 </span>
                  <span> % </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="4" height="10" style="background-color: white; border-left: none"></td>
>>>>>>> Stashed changes
            </tr>
            <tr>
              <td rowspan="7" class="cellStyle" style="
                  color: white;
                  font-weight: 600;
<<<<<<< Updated upstream
                  background: #38b000;
=======
                  background: rgb(85 116 36);
>>>>>>> Stashed changes
                ">
                <div class="w-full flex justify-center items-center">
                  <div class="vertical-text">Planlı Duruş</div>
                </div>
                <div class="spanStyle">Planlı Duruş</div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>Vardiya Yok</td>
<<<<<<< Updated upstream
              <td class="text-right brn">3,17</td>
              <td class="bln">%</td>
              <td class="text-right brn">46</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Hazırlık</td>
              <td class="text-right brn">2,21</td>
              <td class="bln">%</td>
              <td class="text-right brn">32</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Yemek Molası</td>
              <td class="text-right brn">1,40</td>
              <td class="bln">%</td>
              <td class="text-right brn">20</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Bobin Değişimi</td>
              <td class="text-right brn">0,19</td>
              <td class="bln">%</td>
              <td class="text-right brn">16</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Ürün Değişimi</td>
              <td class="text-right brn">0,31</td>
              <td class="bln">%</td>
              <td class="text-right brn">5</td>
              <td class="bln">dk</td>
            </tr>
            <tr class="greenPlanned">
              <td>Temizlik</td>
              <td class="text-right brn">0,31</td>
              <td class="bln">%</td>
              <td class="text-right brn">5</td>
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
=======
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 3,17 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 46 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>Hazırlık</td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 2,21 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 32 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>Yemek Molası</td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 1,40 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 20 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>Bobin Değişimi</td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,19 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 16 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr class="greenPlanned">
              <td>Ürün Değişimi</td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,31 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 5 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr class="planned2">
              <td>Temizlik</td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,31 </span>
                  <span> % </span>
                </div>
              </td>
              <td>
                <div class="flex w-full justify-between gap-x-1">
                  <span> 5 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="4" height="10" style="background-color: white; border-left: none"></td>
            </tr>
            <tr>
              <td rowspan="7" class="cellStyle" style="
                  font-weight: 600;
                  color: white;
                  background-color: #3f3f3f;
>>>>>>> Stashed changes
                  height: 100px;
                ">
                <div class="w-full flex justify-center items-center">
                  <div class="vertical-text">Plansız Duruş</div>
                </div>
                <div class="spanStyle">Plansız Duruş</div>
              </td>
            </tr>
            <tr>
<<<<<<< Updated upstream
              <td class="cell-gray">Bobin Kayması</td>
              <td class="cell-gray text-right brn">0,67</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">10</td>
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
            <tr>
              <td class="cell-gray">Kaşık Makine Arızası</td>
              <td class="cell-gray text-right brn">0,29</td>
              <td class="cell-gray bln">%</td>
              <td class="cell-gray text-right brn">4</td>
              <td class="cell-gray bln">dk</td>
=======
              <td style="background-color: #999999; color: white">
                Bobin Kayması
              </td>
              <td style="background-color: #999999; color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,67 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: #999999; color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 10 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123); color: white">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,29 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 4 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123); color: white">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,29 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 4 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123); color: white">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,29 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 4 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123); color: white">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,29 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 4 </span>
                  <span> dk </span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color: rgb(123 123 123); color: white">
                Kaşık Makine Arızası
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 0,29 </span>
                  <span> % </span>
                </div>
              </td>
              <td style="background-color: rgb(123 123 123); color: white">
                <div class="flex w-full justify-between gap-x-1">
                  <span> 4 </span>
                  <span> dk </span>
                </div>
              </td>
>>>>>>> Stashed changes
            </tr>
          </tbody>
        </table>
        <div class="flex flex-col justify-between w-full items-center text-center"
<<<<<<< Updated upstream
          style="font-size: 25px; background-color: #f8f8f8">
=======
          style="font-size: 25px; background-color: #daecfe">
>>>>>>> Stashed changes
          <div class="flex flex-row w-9/12 justify-between px-4 pt-6 gap-x-2">
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Net Üretim </span>
              <span> 49,908 </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Toplam Üretim </span>
              <span> 49,908 </span>
            </div>
            <div class="flex flex-col w-4/12 py-4 rightScreen">
              <span> Planlanan Üretim </span>
              <span> 54,307 </span>
            </div>
          </div>
          <div class="w-full px-2">
            <vue-apex-charts type="bar" height="450" :options="verticalGraph.chartOptions"
              :series="verticalGraph.series"></vue-apex-charts>
          </div>
        </div>
      </div>
    </div>
    <div ref="pdfContent2" class="flex flex-col p-2 pl-4" id="table2" style="min-height: 1000px;">
      <div class="w-full flex justify-between px-8 mb-2" style="font-size: 12px; color: black; font-weight: 700">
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
              <td>11,499,637</td>
              <td>3,158,323</td>
              <td>774,246</td>
              <td>1,287,467</td>
              <td>3,269,707</td>
              <td>1,736,739</td>
              <td>1,273,155</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
            <tr>
              <td>Kullanılabilirlik</td>
              <td>33.93%</td>
              <td>57.26%</td>
              <td>10.75%</td>
              <td>16.50%</td>
              <td>54.70%</td>
              <td>35.34%</td>
              <td>38.51%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
            </tr>
            <tr>
              <td>Kalite</td>
              <td>77.89%</td>
              <td>81.72%</td>
              <td>0.00%</td>
              <td>100.00%</td>
              <td>100.00%</td>
              <td>100.00%</td>
              <td>100.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
            </tr>
            <tr>
              <td>Performans</td>
              <td>105.04%</td>
              <td>96.55%</td>
              <td>126.97%</td>
              <td>90.99%</td>
              <td>93.02%</td>
              <td>122.66%</td>
              <td>176.39%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
            </tr>
            <tr>
              <td>Hedef OEE min</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
              <td>65.00%</td>
            </tr>
            <tr>
              <td>Hedef OEE max</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
              <td>85.00%</td>
            </tr>
            <tr>
              <td>OEE</td>
              <td>27.76%</td>
              <td>45.18%</td>
              <td>0.00%</td>
              <td>15.01%</td>
              <td>50.88%</td>
              <td>43.35%</td>
              <td>67.92%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
              <td>0.00%</td>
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
<<<<<<< Updated upstream
import scadaLogo from "@/assets/images/scadalogo.png"
=======
>>>>>>> Stashed changes

export default {
  components: {
    VueApexCharts,
    logo,
<<<<<<< Updated upstream
    scadaLogo,
=======
>>>>>>> Stashed changes
  },
  data() {
    return {
      scadaLogo: scadaLogo,
      base64Image: null,
      logo: logo,
      oee: {
        series: [88.39],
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
        series: [96.18],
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
<<<<<<< Updated upstream
                  color: "#212121",
                  fontSize: "18px",
=======
                  color: "#fff",
                  fontSize: "20px",
>>>>>>> Stashed changes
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
        series: [100],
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
        series: [91.9],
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
<<<<<<< Updated upstream
                  color: "#212121",
                  fontSize: "20px",
=======
                  color: "#fff",
                  fontSize: "23px",
>>>>>>> Stashed changes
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
        series: [76, 67, 61],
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
            data: [66.67, 3.17, 2.21, 1.4, 1.09, 0.31, 0.67, 0.29],
          },
        ],
<<<<<<< Updated upstream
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
          data: [44, 55.55, 57, 56, 61, 58, 63, 60, 66, 88, 99, 78]
        }, {
          name: 'Kullanılabilirlik',
          data: [76, 85, 101, 98, 87, 105, 91, 114, 94, 58, 45, 21]
        }, {
          name: 'Performans',
          data: [35, 41, 36, 26, 45, 48, 52, 53, 41, 96, 84, 78]
        }, {
          name: 'Kalite',
          data: [85, 96, 64, 100, 85, 14, 26, 62, 97, 79, 95, 85]
        }],
=======
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
              horizontal: false,
              columnWidth: '70%',
              borderRadiusApplication: 'end'
=======
              borderRadius: 4,
              borderRadiusApplication: "end",
              horizontal: true,
>>>>>>> Stashed changes
            },
          },
          dataLabels: {
            enabled: true,
            style: {
<<<<<<< Updated upstream
              colors: ['white'] // Etiketlerin rengini ayarla
=======
              colors: ["black"],
>>>>>>> Stashed changes
            },
            formatter: function (val) {
<<<<<<< Updated upstream
              return val; // Etiket içeriğini özelleştir
            }
=======
              return val; // Veri etiketini olduğu gibi gösterir
            },
>>>>>>> Stashed changes
          },
          stroke: {
            show: true,
            width: 2,
            colors: ['transparent']
          },
          xaxis: {
<<<<<<< Updated upstream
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
=======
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
>>>>>>> Stashed changes
        },
      },
    };
  },
  computed: {
    ...mapGetters("signalRStore", ["getCustomer"]),
  },
  methods: {
    async generatePDF() {
      const content1 = this.$refs.pdfContent;  // İlk div
      const content2 = this.$refs.pdfContent2; // İkinci div

      try {
        // İlk div'i canvas'a render et
        const canvas1 = await html2canvas(content1, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData1 = canvas1.toDataURL("image/png");

        // PDF oluştur
        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgWidth = pageWidth;
        const imgHeight = (canvas1.height * pageWidth) / canvas1.width;

        // İlk div'i PDF'e ekle
        pdf.addImage(imgData1, "PNG", 0, 0, imgWidth, imgHeight);

        // Yeni sayfa ekle
        pdf.addPage();

        // İkinci div'i canvas'a render et
        const canvas2 = await html2canvas(content2, {
          scale: 1,
          useCORS: true,
          logging: true,
        });
        const imgData2 = canvas2.toDataURL("image/png");

        // İkinci div'i PDF'e ekle
        pdf.addImage(imgData2, "PNG", 0, 0, imgWidth, imgHeight);

        // PDF'i kaydet
        pdf.save("chart.pdf");

      } catch (error) {
        console.error("PDF oluşturulurken hata:", error);
      }
<<<<<<< Updated upstream
    }
=======
    },
>>>>>>> Stashed changes
  },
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
