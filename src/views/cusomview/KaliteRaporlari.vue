<template>
  <div>
    <!-- Kriterler Paneli -->
    <div
      style="
        border: 1px solid #e0e0e0;
        border-radius: 4px;
        background-color: #f5f5f5;
        padding: 15px;
        margin-bottom: 20px;
      "
    >
      <div
        style="
          background-color: #e0e0e0;
          padding: 8px 15px;
          margin: -15px -15px 15px -15px;
          border-radius: 4px 4px 0 0;
        "
      >
        <h4 style="margin: 0; font-size: 14px; font-weight: 500">
          Kalite Raporları
        </h4>
      </div>

      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Başlangıç Tarih</label
          >
          <datepicker
            style="width: 100%; margin-bottom: 0"
            v-model="startDate"
            :format="dateFormat"
            monday-first
          />
        </div>

        <div class="vx-col sm:w-3/12 w-full">
          <label style="display: block; margin-bottom: 5px; font-size: 13px"
            >Bitiş Tarih</label
          >
          <datepicker
            style="width: 100%; margin-bottom: 0"
            v-model="endDate"
            :format="dateFormat"
            monday-first
          />
        </div>

        <div
          class="vx-col sm:w-6/12 w-full"
          style="
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
          "
        >
          <vs-button color="primary" @click="listele" style="margin-bottom: 0">
            Listele
          </vs-button>
        </div>
      </div>
    </div>

    <!-- Tablar ve Grafikler -->
    <div class="vx-row mt-4">
      <div class="vx-col w-full">
        <vs-tabs v-model="activeTab">
          <!-- TAB 1: Üretim Hurdaları - Hata Türüne Göre -->
          <vs-tab label="Hata Türü">
            <div class="mt-4" ref="tabChart_0">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Üretim Hurdaları: Hata türüne göre
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div style="background: #ffffff; padding: 5px">
                  <vue-apex-charts
                    type="bar"
                    height="350"
                    :options="chart1.options"
                    :series="chart1.series"
                  />

                  <div
                    style="
                      margin-top: 15px;
                      font-size: 13px;
                      color: #555;
                      line-height: 1.4;
                    "
                  >
                    <template v-if="summaryData.toplamHurda > 0">
                      Ay içinde hurdaya ayrılan parça sayısı
                      <b>{{
                        summaryData.toplamHurda.toLocaleString("tr-TR")
                      }}</b>
                      adettir. Bunların <b>%{{ summaryData.yuzde }}</b
                      >'ini oluşturan hata türleri gösterilmektedir.
                      <b>{{
                        summaryData.eklenmeyen.toLocaleString("tr-TR")
                      }}</b>
                      adet hata grafiğe eklenmemiştir.
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <!-- TAB 2: Üretim Hurdaları - Hata Kaynağına Göre (Pasta Grafik) -->
          <vs-tab label="Kaynağa Göre">
            <div class="mt-4" ref="tabChart_1">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Üretim Hurdaları: Hata kaynağına göre
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div style="background: #ffffff; padding: 5px">
                  <vue-apex-charts
                    type="pie"
                    height="350"
                    :options="chart2.options"
                    :series="chart2.series"
                  />

                  <div
                    style="
                      margin-top: 15px;
                      font-size: 13px;
                      color: #555;
                      line-height: 1.4;
                    "
                  >
                    <template v-if="summaryData2.toplamHurda > 0">
                      Ay içinde hurdaya ayrılan
                      <b>{{
                        summaryData2.toplamHurda.toLocaleString("tr-TR")
                      }}</b>
                      adet parçanın hataya neden olan bölüm bazındaki
                      gösterimidir. Gösterilen dilimler toplamın
                      <b>%{{ summaryData2.yuzde }}</b
                      >'ini oluşturmaktadır. Kalan
                      <b>{{
                        summaryData2.eklenmeyen.toLocaleString("tr-TR")
                      }}</b>
                      adet farklı kaynaklardan gelen hurda grafiğe
                      eklenmemiştir.
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <!-- TAB 3: Üretim Hurdaları - Tespit Edilen (Pasta Grafik) -->
          <vs-tab label="Tespit Yeri">
            <div class="mt-4" ref="tabChart_2">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Üretim Hurdaları: Tespit edilen yere göre
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div style="background: #ffffff; padding: 5px">
                  <vue-apex-charts
                    type="pie"
                    height="350"
                    :options="chart3.options"
                    :series="chart3.series"
                  />

                  <div
                    style="
                      margin-top: 15px;
                      font-size: 13px;
                      color: #555;
                      line-height: 1.4;
                    "
                  >
                    <template v-if="summaryData3.toplamHurda > 0">
                      Ay içinde hurdaya ayrılan
                      <b>{{
                        summaryData3.toplamHurda.toLocaleString("tr-TR")
                      }}</b>
                      adet parçanın tespit edildiği noktalara göre dağılımıdır.
                      Gösterilen dilimler toplamın
                      <b>%{{ summaryData3.yuzde }}</b
                      >'ini oluşturmaktadır. Kalan
                      <b>{{
                        summaryData3.eklenmeyen.toLocaleString("tr-TR")
                      }}</b>
                      adet hurda diğer tespit noktalarına aittir ve grafiğe
                      eklenmemiştir.
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <vs-tab label="Hata Detayı">
            <div class="mt-4" ref="tabChart_6">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <h3
                  style="margin: 0 0 15px 0; font-size: 18px; font-weight: 600"
                >
                  Hata Detayı
                </h3>

                <DxDataGrid
                  :data-source="hataDetayDataSource"
                  height="67vh"
                  :word-wrap-enabled="true"
                  :show-borders="true"
                  :show-row-lines="true"
                  :row-alternation-enabled="true"
                  :allow-column-reordering="true"
                  :allow-column-resizing="true"
                  :column-auto-width="true"
                  :remote-operations="false"
                  column-resizing-mode="widget"
                  :column-min-width="50"
                >
                  <DxPaging :page-size="50" />
                  <DxPager
                    :show-page-size-selector="true"
                    :allowed-page-sizes="[20, 50, 100, 200]"
                    :show-info="true"
                  />
                  <DxColumnFixing :enabled="true" />
                  <DxColumnChooser :enabled="true" />
                  <DxGroupPanel :visible="true" />
                  <DxHeaderFilter :visible="true" />
                  <DxFilterRow :visible="true" />
                  <DxFilterPanel :visible="true" />
                  <DxGrouping :auto-expand-all="true" />
                  <DxExport
                    :enabled="true"
                    :allow-export-selected-data="true"
                  />
                  <DxScrolling mode="standard" />

                  <DxColumn
                    data-field="TUR"
                    caption="Tur"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="TARIH"
                    caption="Tarih"
                    :allow-editing="false"
                    data-type="datetime"
                    format="dd/MM/yyyy"
                  />
                  <DxColumn
                    data-field="VARDIYA"
                    caption="Vr"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="OPERATOR"
                    caption="Operatör"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="OPRTAD"
                    caption="Operatör Adı"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="TZG"
                    caption="Tezgah"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="MPSNO"
                    caption="MPS No"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="HATAKOD"
                    caption="Hata Kodu"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="HATAAD"
                    caption="Hata Adı"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="KOD"
                    caption="Kod"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="AD"
                    caption="Ad"
                    :allow-editing="false"
                  />
                  <DxColumn
                    data-field="ASAMA"
                    caption="Aşama"
                    :allow-editing="false"
                  />

                  <DxColumn
                    data-field="FIREMIK"
                    caption="Fire Miktar"
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0"
                    alignment="right"
                  />
                  <DxColumn
                    data-field="MALIYET"
                    caption="Br. Maliyet"
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0.00"
                    alignment="right"
                  />
                  <DxColumn
                    data-field="TUTAR"
                    caption="Top. Maliyet"
                    :allow-editing="false"
                    data-type="number"
                    format="#,##0.00"
                    alignment="right"
                  />
                </DxDataGrid>
              </div>
            </div>
          </vs-tab>

          <!-- TAB 4: Müşteri İade - Tablo + Grafik -->
          <vs-tab label="Müşteri İade">
            <div class="mt-4" ref="tabChart_3">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Müşteri İade: Hata adetleri
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div class="vx-row">
                  <!-- Sol: Tablo -->
                  <div class="vx-col w-full lg:w-5/12">
                    <div
                      style="
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 10px;
                        max-height: 500px;
                        overflow-y: auto;
                      "
                    >
                      <table style="width: 100%; border-collapse: collapse">
                        <thead
                          style="
                            position: sticky;
                            top: 0;
                            z-index: 10;
                            background-color: #f5f5f5;
                          "
                        >
                          <tr
                            style="
                              background-color: #f5f5f5;
                              border-bottom: 2px solid #e0e0e0;
                            "
                          >
                            <th
                              style="
                                padding: 8px;
                                text-align: left;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Hata Türü
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Adet
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(item, index) in tableData4"
                            :key="index"
                            style="border-bottom: 1px solid #e0e0e0"
                          >
                            <td style="padding: 8px">{{ item.Tanim }}</td>
                            <td
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 500;
                              "
                            >
                              {{ item.FireMik.toLocaleString("tr-TR") }}
                            </td>
                          </tr>
                          <tr v-if="tableData4.length === 0">
                            <td
                              colspan="2"
                              style="
                                padding: 20px;
                                text-align: center;
                                color: #999;
                              "
                            >
                              Veri bulunamadı
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- Sağ: Grafik -->
                  <div class="vx-col w-full lg:w-7/12">
                    <vue-apex-charts
                      type="bar"
                      height="500"
                      :options="chart4.options"
                      :series="chart4.series"
                    />
                  </div>
                </div>

                <!-- Alt Tablo: KaliteRpMusteriIade2 -->
                <div class="vx-row mt-4">
                  <div class="vx-col w-full">
                    <div
                      style="
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 10px;
                        max-height: 400px;
                        overflow-y: auto;
                      "
                    >
                      <table style="width: 100%; border-collapse: collapse">
                        <thead
                          style="
                            position: sticky;
                            top: 0;
                            z-index: 10;
                            background-color: #f5f5f5;
                          "
                        >
                          <tr
                            style="
                              background-color: #f5f5f5;
                              border-bottom: 2px solid #e0e0e0;
                            "
                          >
                            <th
                              style="
                                padding: 8px;
                                text-align: left;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Müşteri
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              İade Parça (çeşit)
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Toplam İade Parça(adet)
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Toplam Satış Fiyatı
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(item, index) in tableData5"
                            :key="index"
                            style="border-bottom: 1px solid #e0e0e0"
                          >
                            <td style="padding: 8px">
                              {{ item.CARIAD || "" }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.KOD_SAYISI) }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.MIKTAR) }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.TUTAR) }}
                            </td>
                          </tr>
                          <tr v-if="tableData5.length === 0">
                            <td
                              colspan="4"
                              style="
                                padding: 20px;
                                text-align: center;
                                color: #999;
                              "
                            >
                              Veri bulunamadı
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <!-- TAB: Müşteri Ücretsiz Değişim - Tablo + Grafik -->
          <vs-tab label="Müşteri Ücretsiz Değişim">
            <div class="mt-4" ref="tabChart_7">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Müşteri Ücretsiz Değişim: Hata adetleri
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div class="vx-row">
                  <!-- Sol: Tablo -->
                  <div class="vx-col w-full lg:w-5/12">
                    <div
                      style="
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 10px;
                        max-height: 500px;
                        overflow-y: auto;
                      "
                    >
                      <table style="width: 100%; border-collapse: collapse">
                        <thead
                          style="
                            position: sticky;
                            top: 0;
                            z-index: 10;
                            background-color: #f5f5f5;
                          "
                        >
                          <tr
                            style="
                              background-color: #f5f5f5;
                              border-bottom: 2px solid #e0e0e0;
                            "
                          >
                            <th
                              style="
                                padding: 8px;
                                text-align: left;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Hata Türü
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Adet
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(item, index) in tableData6"
                            :key="index"
                            style="border-bottom: 1px solid #e0e0e0"
                          >
                            <td style="padding: 8px">{{ item.Tanim }}</td>
                            <td
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 500;
                              "
                            >
                              {{ item.FireMik.toLocaleString("tr-TR") }}
                            </td>
                          </tr>
                          <tr v-if="tableData6.length === 0">
                            <td
                              colspan="2"
                              style="
                                padding: 20px;
                                text-align: center;
                                color: #999;
                              "
                            >
                              Veri bulunamadı
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- Sağ: Grafik -->
                  <div class="vx-col w-full lg:w-7/12">
                    <vue-apex-charts
                      type="bar"
                      height="500"
                      :options="chart6.options"
                      :series="chart6.series"
                    />
                  </div>
                </div>

                <!-- Alt Tablo: KaliteRpMusteriDegisim2 -->
                <div class="vx-row mt-4">
                  <div class="vx-col w-full">
                    <div
                      style="
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 10px;
                        max-height: 400px;
                        overflow-y: auto;
                      "
                    >
                      <table style="width: 100%; border-collapse: collapse">
                        <thead
                          style="
                            position: sticky;
                            top: 0;
                            z-index: 10;
                            background-color: #f5f5f5;
                          "
                        >
                          <tr
                            style="
                              background-color: #f5f5f5;
                              border-bottom: 2px solid #e0e0e0;
                            "
                          >
                            <th
                              style="
                                padding: 8px;
                                text-align: left;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Müşteri
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Değişim Parça (çeşit)
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Toplam Değişim Parça(adet)
                            </th>
                            <th
                              style="
                                padding: 8px;
                                text-align: right;
                                font-weight: 600;
                                background-color: #f5f5f5;
                              "
                            >
                              Toplam Satış Fiyatı
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(item, index) in tableData7"
                            :key="index"
                            style="border-bottom: 1px solid #e0e0e0"
                          >
                            <td style="padding: 8px">
                              {{ item.CARIAD || "" }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.KOD_SAYISI) }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.MIKTAR) }}
                            </td>
                            <td style="padding: 8px; text-align: right">
                              {{ formatNumber(item.TUTAR) }}
                            </td>
                          </tr>
                          <tr v-if="tableData7.length === 0">
                            <td
                              colspan="4"
                              style="
                                padding: 20px;
                                text-align: center;
                                color: #999;
                              "
                            >
                              Veri bulunamadı
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <!-- TAB 5: Müşteri İade PPM -->
          <vs-tab label="Müşteri PPM">
            <!-- Müşteri Butonları (Export dışında) -->
            <div class="vx-row mb-4 mt-4">
              <div class="vx-col w-full">
                <div style="display: flex; flex-wrap: wrap; gap: 8px">
                  <vs-button
                    v-for="(item, index) in distinctPpmMusteriler"
                    :key="index"
                    :type="
                      selectedPpmMusteri === item.CARIKOD ? 'filled' : 'border'
                    "
                    :color="
                      selectedPpmMusteri === item.CARIKOD ? 'warning' : 'dark'
                    "
                    size="small"
                    @click="selectedPpmMusteri = item.CARIKOD"
                    style="margin: 0"
                  >
                    {{ item.CARIAD }}
                  </vs-button>
                </div>
              </div>
            </div>

            <div class="mt-4" ref="tabChart_4">
              <div
                style="
                  background: #ffffff;
                  padding: 15px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Müşteri İade PPM
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Grafiği PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Grafiği PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <!-- Seçilen Müşteri Detay Tablosu -->
                <div class="vx-row" v-if="selectedPpmMusteri">
                  <div class="vx-col w-full">
                    <div
                      style="
                        border: 1px solid #e0e0e0;
                        border-radius: 4px;
                        padding: 10px;
                        margin-bottom: 20px;
                      "
                    >
                      <h4
                        style="
                          margin: 0 0 15px 0;
                          font-size: 16px;
                          font-weight: 600;
                        "
                      >
                        {{ selectedPpmMusteriInfo.CARIAD }}
                        <span
                          v-if="selectedPpmMusteriInfo.HEDEF"
                          style="
                            color: #666;
                            font-weight: 400;
                            margin-left: 10px;
                          "
                        >
                          Hedef:
                          {{ formatNumber(selectedPpmMusteriInfo.HEDEF) }}
                        </span>
                      </h4>
                      <div style="max-height: 500px; overflow-y: auto">
                        <table style="width: 100%; border-collapse: collapse">
                          <thead
                            style="
                              position: sticky;
                              top: 0;
                              z-index: 10;
                              background-color: #f5f5f5;
                            "
                          >
                            <tr
                              style="
                                background-color: #f5f5f5;
                                border-bottom: 2px solid #e0e0e0;
                              "
                            >
                              <th
                                style="
                                  padding: 8px;
                                  text-align: left;
                                  font-weight: 600;
                                  background-color: #f5f5f5;
                                "
                              >
                                Tarih
                              </th>
                              <th
                                style="
                                  padding: 8px;
                                  text-align: right;
                                  font-weight: 600;
                                  background-color: #f5f5f5;
                                "
                              >
                                Sevkiyat Miktarı
                              </th>
                              <th
                                style="
                                  padding: 8px;
                                  text-align: right;
                                  font-weight: 600;
                                  background-color: #f5f5f5;
                                "
                              >
                                İade
                              </th>
                              <th
                                style="
                                  padding: 8px;
                                  text-align: right;
                                  font-weight: 600;
                                  background-color: #f5f5f5;
                                "
                              >
                                PPM
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              v-for="(item, index) in selectedPpmMusteriDetails"
                              :key="index"
                              style="border-bottom: 1px solid #e0e0e0"
                            >
                              <td style="padding: 8px">{{ item.AY || "-" }}</td>
                              <td style="padding: 8px; text-align: right">
                                {{ formatNumber(item.SEVK) }}
                              </td>
                              <td style="padding: 8px; text-align: right">
                                {{ formatNumber(item.IADE) }}
                              </td>
                              <td
                                style="
                                  padding: 8px;
                                  text-align: right;
                                  font-weight: 500;
                                "
                              >
                                {{ formatNumber(item.PPM) }}
                              </td>
                            </tr>
                            <tr v-if="selectedPpmMusteriDetails.length === 0">
                              <td
                                colspan="4"
                                style="
                                  padding: 20px;
                                  text-align: center;
                                  color: #999;
                                "
                              >
                                Bu müşteri için veri bulunamadı
                              </td>
                            </tr>
                            <!-- TOPLAM Satırı -->
                            <tr
                              v-if="selectedPpmMusteriDetails.length > 0"
                              style="
                                background-color: #f5f5f5;
                                font-weight: 600;
                                border-top: 2px solid #e0e0e0;
                              "
                            >
                              <td style="padding: 8px">TOPLAM</td>
                              <td style="padding: 8px; text-align: right">
                                {{
                                  formatNumber(
                                    selectedPpmMusteriInfo.TOPLAM_SEVK
                                  )
                                }}
                              </td>
                              <td style="padding: 8px; text-align: right">
                                {{
                                  formatNumber(
                                    selectedPpmMusteriInfo.TOPLAM_IADE
                                  )
                                }}
                              </td>
                              <td style="padding: 8px; text-align: right">
                                {{
                                  formatNumber(
                                    selectedPpmMusteriInfo.HESAPLANAN_PPM
                                  )
                                }}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </vs-tab>

          <!-- TAB 6: Üretim Tashihleri -->
          <vs-tab label="Üretim Tashihleri">
            <div class="mt-4" ref="tabChart_5">
              <div
                style="
                  background: #ffffff;
                  padding: 20px;
                  border: 1px solid #e0e0e0;
                  border-radius: 4px;
                "
              >
                <div
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 10px;
                  "
                >
                  <h3 style="margin: 0; font-size: 18px; font-weight: 600">
                    Üretim Tashihleri
                  </h3>

                  <div>
                    <vs-button
                      size="small"
                      class="mr-2"
                      @click="downloadCurrentChartImage"
                    >
                      Tabloyu PNG Olarak İndir
                    </vs-button>
                    <vs-button
                      size="small"
                      color="success"
                      @click="downloadCurrentChartPdf"
                    >
                      Tabloyu PDF Olarak İndir
                    </vs-button>
                  </div>
                </div>

                <div style="display: flex; justify-content: center">
                  <div
                    style="
                      border: 1px solid #e0e0e0;
                      border-radius: 4px;
                      padding: 10px;
                      max-height: 500px;
                      overflow-y: auto;
                      width: 100%;
                      max-width: 600px;
                    "
                  >
                    <table style="width: 100%; border-collapse: collapse">
                      <thead
                        style="
                          position: sticky;
                          top: 0;
                          z-index: 10;
                          background-color: #f5f5f5;
                        "
                      >
                        <tr
                          style="
                            background-color: #f5f5f5;
                            border-bottom: 2px solid #e0e0e0;
                          "
                        >
                          <th
                            style="
                              padding: 8px;
                              text-align: left;
                              font-weight: 600;
                              background-color: #f5f5f5;
                              width: 40%;
                            "
                          >
                            Tashih Yeri
                          </th>
                          <th
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 600;
                              background-color: #f5f5f5;
                              width: 20%;
                            "
                          >
                            Toplam Miktar (adet)
                          </th>
                          <th
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 600;
                              background-color: #f5f5f5;
                              width: 20%;
                            "
                          >
                            Toplam Süre (saat)
                          </th>
                          <th
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 600;
                              background-color: #f5f5f5;
                              width: 20%;
                            "
                          >
                            Toplam Maliyet (TL)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(item, index) in tahsisData"
                          :key="index"
                          style="border-bottom: 1px solid #e0e0e0"
                        >
                          <td style="padding: 8px">
                            {{ item.Tanim }}
                          </td>
                          <td
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 500;
                            "
                          >
                            {{ formatNumber(item.Miktar) }}
                          </td>
                          <td
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 500;
                            "
                          >
                            {{ formatNumber(item.Sure) }}
                          </td>
                          <td
                            style="
                              padding: 8px;
                              text-align: right;
                              font-weight: 500;
                            "
                          >
                            {{ formatNumber(item.Maliyet) }}
                          </td>
                        </tr>
                        <tr v-if="tahsisData.length === 0">
                          <td
                            colspan="4"
                            style="
                              padding: 20px;
                              text-align: center;
                              color: #999;
                            "
                          >
                            Veri bulunamadı
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Alt Özet -->
                <div
                  v-if="tahsisToplamMiktar > 0"
                  style="
                    margin-top: 15px;
                    font-size: 13px;
                    color: #555;
                    text-align: center;
                  "
                >
                  <span v-if="formattedStartDate && formattedEndDate">
                    {{ formattedStartDate }} - {{ formattedEndDate }}
                    tarihleri arasında
                  </span>
                  <b>{{ tahsisToplamMiktar.toLocaleString("tr-TR") }}</b>
                  adet parça tashih edilmiştir.
                </div>
              </div>
            </div>
          </vs-tab>
        </vs-tabs>
      </div>
    </div>
  </div>
</template>

<script>
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import "vue2-datepicker/locale/tr";
import VueApexCharts from "vue-apexcharts";
import moment from "moment";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxColumnFixing,
  DxColumnChooser,
  DxGroupPanel,
  DxHeaderFilter,
  DxFilterRow,
  DxFilterPanel,
  DxGrouping,
  DxExport,
  DxScrolling,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";

export default {
  name: "KaliteRaporlari",
  components: {
    datepicker: DatePicker,
    VueApexCharts,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxPager,
    DxColumnFixing,
    DxColumnChooser,
    DxGroupPanel,
    DxHeaderFilter,
    DxFilterRow,
    DxFilterPanel,
    DxGrouping,
    DxExport,
    DxScrolling,
  },
  data() {
    return {
      startDate: null,
      endDate: null,
      dateFormat: "DD.MM.YYYY",
      activeTab: 0,
      summaryData: {
        toplamHurda: 0,
        gosterilenToplam: 0,
        yuzde: 0,
        eklenmeyen: 0,
      },
      summaryData2: {
        toplamHurda: 0,
        gosterilenToplam: 0,
        yuzde: 0,
        eklenmeyen: 0,
      },
      summaryData3: {
        toplamHurda: 0,
        gosterilenToplam: 0,
        yuzde: 0,
        eklenmeyen: 0,
      },
      chart1: {
        // API'den gelecek verilerle doldurulacak
        series: [],
        options: {
          chart: {
            toolbar: { show: false },
          },
          plotOptions: {
            bar: {
              horizontal: true,
              barHeight: "60%",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["#000"],
              fontSize: "12px",
            },
            formatter(val) {
              return val;
            },
          },
          xaxis: {
            // API'den gelecek kategoriler
            categories: [],
            title: {
              text: "Adet",
            },
          },
          yaxis: {
            title: {
              text: "Hata Türü",
            },
          },
          colors: ["#3b82f6"],
          grid: {
            borderColor: "#e0e0e0",
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} adet`;
              },
            },
          },
          legend: {
            show: false,
          },
        },
      },
      chart2: {
        series: [],
        options: {
          chart: {
            toolbar: { show: false },
          },
          labels: [],
          legend: {
            position: "right",
          },
          dataLabels: {
            enabled: true,
            formatter(val) {
              // val: yüzde
              return `${Math.round(val)}%`;
            },
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} adet`;
              },
            },
          },
        },
      },
      chart3: {
        series: [],
        options: {
          chart: {
            toolbar: { show: false },
          },
          labels: [],
          legend: {
            position: "right",
          },
          dataLabels: {
            enabled: true,
            formatter(val) {
              return `${Math.round(val)}%`;
            },
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} adet`;
              },
            },
          },
        },
      },
      chart4: {
        series: [],
        options: {
          chart: {
            toolbar: { show: false },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "60%",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["#000"],
              fontSize: "12px",
            },
            formatter(val) {
              return val;
            },
          },
          xaxis: {
            categories: [],
            title: {
              text: "Hata Türü",
            },
            labels: {
              rotate: -90,
              rotateAlways: true,
              style: {
                fontSize: "11px",
              },
              offsetY: 0,
              maxHeight: 120,
            },
          },
          yaxis: {
            title: {
              text: "Adet",
            },
          },
          colors: ["#3b82f6"],
          grid: {
            borderColor: "#e0e0e0",
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} adet`;
              },
            },
          },
          legend: {
            show: false,
          },
        },
      },
      tableData4: [],
      tableData5: [],
      tableData6: [],
      tableData7: [],
      chart6: {
        series: [],
        options: {
          chart: {
            toolbar: { show: false },
          },
          plotOptions: {
            bar: {
              horizontal: false,
              columnWidth: "60%",
            },
          },
          dataLabels: {
            enabled: true,
            style: {
              colors: ["#000"],
              fontSize: "12px",
            },
            formatter(val) {
              return val;
            },
          },
          xaxis: {
            categories: [],
            title: {
              text: "Hata Türü",
            },
            labels: {
              rotate: -90,
              rotateAlways: true,
              style: {
                fontSize: "11px",
              },
              offsetY: 0,
              maxHeight: 120,
            },
          },
          yaxis: {
            title: {
              text: "Adet",
            },
          },
          colors: ["#3b82f6"],
          grid: {
            borderColor: "#e0e0e0",
          },
          tooltip: {
            y: {
              formatter(val) {
                return `${val} adet`;
              },
            },
          },
          legend: {
            show: false,
          },
        },
      },
      ppmRawData: [],
      groupedPpmData: [],
      selectedPpmMusteri: null,
      tahsisData: [],
      hataDetayData: [],
      hataDetayHeaders: [],
      hataDetayDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: null,
        }),
      }),
    };
  },
  computed: {
    distinctPpmMusteriler() {
      // CARIAD'a göre distinct müşteriler
      const seen = new Set();
      return this.groupedPpmData.filter((item) => {
        const cariad = (item.CARIAD || "").trim();
        if (!cariad || seen.has(cariad)) {
          return false;
        }
        seen.add(cariad);
        return true;
      });
    },
    selectedPpmMusteriInfo() {
      if (!this.selectedPpmMusteri) return {};
      return (
        this.groupedPpmData.find(
          (x) => x.CARIKOD === this.selectedPpmMusteri
        ) || {}
      );
    },
    selectedPpmMusteriDetails() {
      if (!this.selectedPpmMusteri) return [];
      return this.ppmRawData.filter(
        (x) => (x.CARIKOD || "").trim() === this.selectedPpmMusteri
      );
    },
    formattedStartDate() {
      return this.startDate
        ? moment(this.startDate).format(this.dateFormat)
        : "";
    },
    formattedEndDate() {
      return this.endDate ? moment(this.endDate).format(this.dateFormat) : "";
    },
    tahsisToplamMiktar() {
      if (!Array.isArray(this.tahsisData) || this.tahsisData.length === 0)
        return 0;
      return this.tahsisData.reduce(
        (sum, x) => sum + (Number(x.Miktar) || 0),
        0
      );
    },
  },
  watch: {
    distinctPpmMusteriler: {
      handler(newVal) {
        // İlk müşteriyi otomatik seç
        if (newVal && newVal.length > 0 && !this.selectedPpmMusteri) {
          this.selectedPpmMusteri = newVal[0].CARIKOD;
        }
      },
      immediate: true,
    },
  },
  methods: {
    getTabRefName(tabIndex) {
      // Tab index'ine göre doğru ref ismini döndür
      const refMap = {
        0: "tabChart_0", // Hata Türü
        1: "tabChart_1", // Kaynağa Göre
        2: "tabChart_2", // Tespit Yeri
        3: "tabChart_6", // Hata Detayı
        4: "tabChart_3", // Müşteri İade
        5: "tabChart_7", // Müşteri Ücretsiz Değişim
        6: "tabChart_4", // Müşteri PPM
        7: "tabChart_5", // Üretim Tashihleri
      };
      return refMap[tabIndex] || `tabChart_${tabIndex}`;
    },
    async downloadCurrentChartImage() {
      const refName = this.getTabRefName(this.activeTab);
      const el = this.$refs[refName];
      if (!el) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Grafik bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
        });
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "kalite_raporu_grafik.png";
        link.click();
      } catch (e) {
        console.error("Grafik PNG indirilirken hata:", e);
        this.$vs.notify({
          title: "Hata",
          text: "Grafik PNG oluşturulurken bir hata oluştu.",
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async downloadCurrentChartPdf() {
      const refName = this.getTabRefName(this.activeTab);
      const el = this.$refs[refName];
      if (!el) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Grafik bulunamadı.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();
        const canvas = await html2canvas(el, {
          scale: 2,
          useCORS: true,
        });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("landscape", "mm", "a4");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const posY = (pageHeight - imgHeight) / 2;

        pdf.addImage(imgData, "PNG", 0, posY, imgWidth, imgHeight);
        pdf.save("kalite_raporu_grafik.pdf");
      } catch (e) {
        console.error("Grafik PDF indirilirken hata:", e);
        this.$vs.notify({
          title: "Hata",
          text: "Grafik PDF oluşturulurken bir hata oluştu.",
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
    async listele() {
      // Tarihleri YYYY/MM/DD formatına çevir
      const startDateFormatted = this.startDate
        ? moment(this.startDate).format("YYYY/MM/DD")
        : "";
      const endDateFormatted = this.endDate
        ? moment(this.endDate).format("YYYY/MM/DD")
        : "";

      if (!startDateFormatted || !endDateFormatted) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Başlangıç ve bitiş tarihlerini seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();

      try {
        await this.loadHataTuruneGore(startDateFormatted, endDateFormatted);
        await this.loadHataKaynaginaGore(startDateFormatted, endDateFormatted);
        await this.loadHataTespitYerineGore(
          startDateFormatted,
          endDateFormatted
        );
        await this.loadMusteriIade(startDateFormatted, endDateFormatted);
        await this.loadMusteriIade2(startDateFormatted, endDateFormatted);
        await this.loadMusteriDegisim(startDateFormatted, endDateFormatted);
        await this.loadMusteriDegisim2(startDateFormatted, endDateFormatted);
        await this.loadMusteriIadePpm(startDateFormatted, endDateFormatted);
        await this.loadUretimTashihleri(startDateFormatted, endDateFormatted);
        await this.loadKaliteRpDetay(startDateFormatted, endDateFormatted);
      } catch (error) {
        console.error("Kalite raporları yüklenirken hata:", error);
      } finally {
        this.$vs.loading.close();
      }
    },
    async loadHataTuruneGore(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpHataTuruneGore",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpHataTuruneGore response:", parsed);

          // Veri yapısını normalize et (doğrudan dizi mi? yoksa parsed.data mı?)
          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.chart1.series = [];
            this.chart1.options = {
              ...this.chart1.options,
              xaxis: {
                ...(this.chart1.options.xaxis || {}),
                categories: [],
              },
            };
            this.summaryData = {
              toplamHurda: 0,
              gosterilenToplam: 0,
              yuzde: 0,
              eklenmeyen: 0,
            };
            return;
          }

          // FireMik'e göre büyükten küçüğe sırala
          const sorted = [...rows].sort(
            (a, b) => (Number(b.FireMik) || 0) - (Number(a.FireMik) || 0)
          );

          // Toplam hesapla (tüm datadan)
          const toplamHurda = sorted.reduce(
            (sum, x) => sum + (Number(x.FireMik) || 0),
            0
          );

          // Sadece ilk 6 tanesini al (grafikte gösterilecek)
          const top6 = sorted.slice(0, 6);
          const categories = top6.map((x) => (x.Tanim || "").trim());
          const values = top6.map((x) => Number(x.FireMik) || 0);

          // Gösterilen 6 tanesinin toplamı
          const gosterilenToplam = values.reduce((sum, val) => sum + val, 0);

          // Yüzde hesapla
          const yuzde =
            toplamHurda > 0
              ? Math.round((gosterilenToplam / toplamHurda) * 100)
              : 0;

          // Grafiğe eklenmeyen miktar
          const eklenmeyen = toplamHurda - gosterilenToplam;

          // Summary data'yı güncelle
          this.summaryData = {
            toplamHurda,
            gosterilenToplam,
            yuzde,
            eklenmeyen,
          };

          // Grafik serisini doldur (sadece ilk 6)
          this.chart1.series = [
            {
              name: "Fire Miktarı",
              data: values,
            },
          ];

          // X ekseni kategorilerini güncelle (sadece ilk 6)
          this.chart1.options = {
            ...this.chart1.options,
            xaxis: {
              ...(this.chart1.options.xaxis || {}),
              categories,
            },
          };
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem sırasında bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadHataKaynaginaGore(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpHataKaynaginaGore",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpHataKaynaginaGore response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.chart2.series = [];
            this.chart2.options = {
              ...this.chart2.options,
              labels: [],
            };
            this.summaryData2 = {
              toplamHurda: 0,
              gosterilenToplam: 0,
              yuzde: 0,
              eklenmeyen: 0,
            };
            return;
          }

          const sorted = [...rows].sort(
            (a, b) => (Number(b.FireMik) || 0) - (Number(a.FireMik) || 0)
          );

          const toplamHurda = sorted.reduce(
            (sum, x) => sum + (Number(x.FireMik) || 0),
            0
          );

          // En yüksek 5 kaynağı grafikte göster
          const top5 = sorted.slice(0, 5);
          const labels = top5.map((x) => (x.Tanim || "").trim());
          const values = top5.map((x) => Number(x.FireMik) || 0);

          const gosterilenToplam = values.reduce((sum, val) => sum + val, 0);

          const yuzde =
            toplamHurda > 0
              ? Math.round((gosterilenToplam / toplamHurda) * 100)
              : 0;

          const eklenmeyen = toplamHurda - gosterilenToplam;

          this.summaryData2 = {
            toplamHurda,
            gosterilenToplam,
            yuzde,
            eklenmeyen,
          };

          this.chart2.series = values;
          this.chart2.options = {
            ...this.chart2.options,
            labels,
          };
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem sırasında bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadHataTespitYerineGore(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpTespitYerineGore",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpTespitYerineGore response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.chart3.series = [];
            this.chart3.options = {
              ...this.chart3.options,
              labels: [],
            };
            this.summaryData3 = {
              toplamHurda: 0,
              gosterilenToplam: 0,
              yuzde: 0,
              eklenmeyen: 0,
            };
            return;
          }

          const sorted = [...rows].sort(
            (a, b) => (Number(b.FireMik) || 0) - (Number(a.FireMik) || 0)
          );

          const toplamHurda = sorted.reduce(
            (sum, x) => sum + (Number(x.FireMik) || 0),
            0
          );

          // En yüksek 5 tespit yerini grafikte göster
          const top5 = sorted.slice(0, 5);
          const labels = top5.map((x) => (x.Tanim || "").trim());
          const values = top5.map((x) => Number(x.FireMik) || 0);

          const gosterilenToplam = values.reduce((sum, val) => sum + val, 0);

          const yuzde =
            toplamHurda > 0
              ? Math.round((gosterilenToplam / toplamHurda) * 100)
              : 0;

          const eklenmeyen = toplamHurda - gosterilenToplam;

          this.summaryData3 = {
            toplamHurda,
            gosterilenToplam,
            yuzde,
            eklenmeyen,
          };

          this.chart3.series = values;
          this.chart3.options = {
            ...this.chart3.options,
            labels,
          };
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem sırasında bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadMusteriIade(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpMusteriIade",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpMusteriIade response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.tableData4 = [];
            this.chart4.series = [];
            this.chart4.options = {
              ...this.chart4.options,
              xaxis: {
                ...(this.chart4.options.xaxis || {}),
                categories: [],
              },
            };
            return;
          }

          // FireMik'e göre büyükten küçüğe sırala
          const sorted = [...rows].sort(
            (a, b) => (Number(b.FireMik) || 0) - (Number(a.FireMik) || 0)
          );

          // Tablo için tüm datayı sakla
          this.tableData4 = sorted.map((x) => ({
            Tanim: (x.Tanim || "").trim(),
            FireMik: Number(x.FireMik) || 0,
          }));

          // Grafik için tüm datayı kullan (veya istersen sadece ilk N tanesini)
          const categories = sorted.map((x) => (x.Tanim || "").trim());
          const values = sorted.map((x) => Number(x.FireMik) || 0);

          this.chart4.series = [
            {
              name: "Adet",
              data: values,
            },
          ];

          this.chart4.options = {
            ...this.chart4.options,
            xaxis: {
              ...(this.chart4.options.xaxis || {}),
              categories,
            },
          };
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri iade raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadMusteriIade2(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpMusteriIade2",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpMusteriIade2 response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.tableData5 = [];
            return;
          }

          // Tüm datayı sakla
          this.tableData5 = rows;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri iade 2 raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadMusteriDegisim(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpMusteriDegisim",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpMusteriDegisim response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.tableData6 = [];
            this.chart6.series = [];
            this.chart6.options = {
              ...this.chart6.options,
              xaxis: {
                ...(this.chart6.options.xaxis || {}),
                categories: [],
              },
            };
            return;
          }

          // FireMik'e göre büyükten küçüğe sırala
          const sorted = [...rows].sort(
            (a, b) => (Number(b.FireMik) || 0) - (Number(a.FireMik) || 0)
          );

          // Tablo için tüm datayı sakla
          this.tableData6 = sorted.map((x) => ({
            Tanim: (x.Tanim || "").trim(),
            FireMik: Number(x.FireMik) || 0,
          }));

          // Grafik için tüm datayı kullan (veya istersen sadece ilk N tanesini)
          const categories = sorted.map((x) => (x.Tanim || "").trim());
          const values = sorted.map((x) => Number(x.FireMik) || 0);

          this.chart6.series = [
            {
              name: "Adet",
              data: values,
            },
          ];

          this.chart6.options = {
            ...this.chart6.options,
            xaxis: {
              ...(this.chart6.options.xaxis || {}),
              categories,
            },
          };
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri ücretsiz değişim raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadMusteriDegisim2(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpMusteriDegisim2",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpMusteriDegisim2 response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.tableData7 = [];
            return;
          }

          // Tüm datayı sakla
          this.tableData7 = rows;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri ücretsiz değişim 2 raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    formatNumber(value) {
      if (value === null || value === undefined) return "";
      if (typeof value === "number") {
        return value.toLocaleString("tr-TR");
      }
      return value;
    },
    async loadMusteriIadePpm(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpMusteriIadePpm",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];
          this.ppmRawData = rows;

          // Müşteri bazlı gruplama
          if (Array.isArray(rows) && rows.length > 0) {
            // CARIKOD'a göre grupla
            const grouped = {};
            rows.forEach((row) => {
              const key = (row.CARIKOD || "").trim();
              if (!grouped[key]) {
                grouped[key] = {
                  CARIKOD: key,
                  CARIAD: (row.CARIAD || "").trim(),
                  TOPLAM_SEVK: 0,
                  TOPLAM_IADE: 0,
                  HEDEF: row.HEDEF || null,
                };
              }
              grouped[key].TOPLAM_SEVK += Number(row.SEVK) || 0;
              grouped[key].TOPLAM_IADE += Number(row.IADE) || 0;
            });

            // PPM hesapla ve sırala
            this.groupedPpmData = Object.values(grouped)
              .map((item) => {
                // PPM = (IADE / SEVK) * 1000000
                const hesaplananPpm =
                  item.TOPLAM_SEVK > 0
                    ? Math.round(
                        (item.TOPLAM_IADE / item.TOPLAM_SEVK) * 1000000
                      )
                    : 0;

                // Hedef ile karşılaştır (renk durumu)
                let ppmStatus = "yesil"; // Hedef altında veya hedef yok
                if (item.HEDEF) {
                  const hedef = Number(item.HEDEF);
                  if (hesaplananPpm > hedef * 1.2) {
                    ppmStatus = "kirmizi"; // Hedefin %120'sinden fazla
                  } else if (hesaplananPpm > hedef) {
                    ppmStatus = "sari"; // Hedefin üstünde ama %120'nin altında
                  }
                }

                return {
                  ...item,
                  HESAPLANAN_PPM: hesaplananPpm,
                  ppmStatus,
                };
              })
              .sort((a, b) => b.HESAPLANAN_PPM - a.HESAPLANAN_PPM); // PPM'e göre büyükten küçüğe
          } else {
            this.groupedPpmData = [];
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Müşteri iade PPM raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadUretimTashihleri(startDateFormatted, endDateFormatted) {
      // KaliteRpTashihList sorgusu - üretim tashihleri
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpTashihList",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          // Şimdilik sadece datayı saklayıp konsola basıyoruz.
          // Tablo kolonlarını sen verdiğinde burayı detaylandıracağız.
          this.tahsisData = rows;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Üretim tashihleri raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
    async loadKaliteRpDetay(startDateFormatted, endDateFormatted) {
      this.kriterler1 = {
        metin1: startDateFormatted,
        metin2: endDateFormatted,
        queryKey: "KaliteRpDetay",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response.status === 200) {
          const raw = response.data.data.dataJson;
          const parsed = JSON.parse(raw);
          console.log("KaliteRpDetay response:", parsed);

          const rows = Array.isArray(parsed) ? parsed : parsed.data || [];

          if (!Array.isArray(rows) || !rows.length) {
            this.hataDetayData = [];
            this.hataDetayHeaders = [];
            this.hataDetayDataSource.store().clear();
            console.log("KaliteRpDetay: Veri bulunamadı");
            return;
          }

          // İlk satırdan kolon isimlerini al (console için)
          if (rows.length > 0) {
            const firstRow = rows[0];
            this.hataDetayHeaders = Object.keys(firstRow);
            console.log("KaliteRpDetay headers:", this.hataDetayHeaders);
            console.log("KaliteRpDetay ilk satır örneği:", firstRow);
          }

          // Tüm datayı sakla
          this.hataDetayData = rows;
          console.log("KaliteRpDetay data:", rows);
          console.log("KaliteRpDetay data length:", rows.length);

          // DataSource'u güncelle
          const keyField = this.hataDetayHeaders[0] || "id";
          this.hataDetayDataSource = new DataSource({
            store: new ArrayStore({
              data: rows,
              key: keyField,
            }),
          });
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Hata detayı raporu alınırken bir hata oluştu.",
            color: "red",
            position: "top-center",
          });
        }
      } catch (error) {
        console.error("KaliteRpDetay error:", error);
        this.$vs.notify({
          title: "Hata",
          text: error.response
            ? error.response.data.Message
            : "Bir hata oluştu",
          color: "red",
          position: "top-center",
        });
        throw error;
      }
    },
  },
};
</script>
