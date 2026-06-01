<template>
  <div>
    <b-tabs
      v-model="activeTabIndex"
      :nav-class="hideTabHeaders ? 'd-none' : ''"
    >
      <b-tab :title="$t('uts4.tabs.production')" active @click="backButton">
        <div
          class="vx-row"
          :style="`margin:0px;border-radius: 10px
    ;border: 10px solid ${getBorderColor(requestModel.DURUM)};`"
        >
          <div class="vx-col w-full p-3">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-10/12">
                <div class="vx-row">
                  <div class="vx-col w-full lg:w-3/12">
                    <small for="">{{ $t("uts4.labels.scanBarcode") }}</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="listele()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        :placeholder="$t('uts4.placeholders.barcode')"
                        v-model="barcodeCode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="listele()"
                      />
                    </vx-input-group>
                  </div>
                  <div class="vx-col w-full lg:w-2/12">
                    <div class="vx-row mt-3">
                      <div class="vx-col w-full lg:w-6/12">
                        <!--  <div class="vx-row mt-5">
                          <div class="vx-col w-full">
                            <vs-button
                              class="w-full"
                              color="success"
                              @click="getJobs()"
                              style="padding: 3px"
                            >
                              {{ $t("uts4.buttons.selectWorkOrder") }}
                            </vs-button>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                           <vs-button
                              class="w-full mt-6"
                              color="warning"
                              @click="operatorSec()"
                              style="padding: 3px"
                            >
                              {{ $t("uts4.buttons.findOperator") }}
                            </vs-button> 
                          </div>
                        </div>-->
                      </div>
                      <div class="vx-col w-full lg:w-6/12">
                        <vs-button
                          class="w-full"
                          color="danger"
                          @click="getHataGoster()"
                          style="padding: 3px"
                          v-if="ikazMusteriBut == true"
                        >
                          {{ $t("uts4.buttons.customerWarning") }}
                        </vs-button>
                      </div>
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-3/12">
                    <small for="">{{ $t("uts4.labels.station") }}</small>
                    <vs-select
                      autocomplete
                      class="w-full"
                      v-model="requestModel.TEZGAHKOD"
                      @input="onTezgahSelected"
                    >
                      <vs-select-item
                        :key="index"
                        :value="item.KOD"
                        :text="item.KOD + ' - ' + item.AD"
                        v-for="(item, index) in tezgahlar"
                      />
                    </vs-select>
                  </div>
                  <div class="vx-col w-full lg:w-1/12">
                    <small for="">{{ $t("uts4.labels.shift") }}</small>
                    <vs-input
                      style="color: red"
                      disabled
                      :placeholder="$t('uts4.placeholders.shift')"
                      v-model="requestModel.VARD"
                      icon-no-border
                      class="w-full"
                    />
                  </div>
                  <div class="vx-col w-full lg:w-3/12">
                    <small for="">
                      {{
                        requestModel.PERSAD || $t("uts4.placeholders.operator")
                      }}
                    </small>
                    <vs-input
                      style="color: red"
                      disabled
                      :placeholder="$t('uts4.placeholders.operator')"
                      v-model="requestModel.PERSKOD"
                      icon-no-border
                      class="w-full"
                    />
                  </div>
                </div>
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="dataSource"
                      :no-data-text="$t('uts4.tables.noData')"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="12vh"
                      @row-prepared="onRowPrepared"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="105"
                        data-field="EVRAKNO"
                        :caption="$t('uts4.tables.main.docNo')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="210"
                        data-field="KOD"
                        :caption="$t('uts4.tables.main.code')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        :caption="$t('uts4.tables.main.name')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="VRDURT"
                        :caption="$t('uts4.tables.main.vrProd')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="false"
                      />
                      <DxColumn
                        :width="85"
                        data-field="TOPLAM"
                        :caption="$t('uts4.tables.main.total')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="85"
                        data-field="TOPURT"
                        :caption="$t('uts4.tables.main.production')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="TOPFIRE"
                        :caption="$t('uts4.tables.main.scrap')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="false"
                      />
                      <DxColumn
                        :width="85"
                        data-field="BAKIYE"
                        :caption="$t('uts4.tables.main.balance')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <!-- <DxColumn
                        :width="120"
                        :fixed="true"
                            :caption="$t('uts4.tables.main.actions')"
                            fixedPosition="right"
                            cellTemplate="KartTemplate"
                            :visible="false"
                          ></DxColumn>
                        -->

                      <template #KartTemplate="{ data }">
                        <div
                          class="flex flex-wrap"
                          v-if="requestModel.DURUM != 'VS'"
                        >
                          <vs-button
                            :disabled="requestModel.DURUM == ''"
                            v-if="
                              data.data.SONDURUSRT == 'DS' ||
                              data.data.SONDURUSRT == ''
                            "
                            class="w-full"
                            style="padding: 2px"
                            size="sm"
                            color="danger"
                            @click="rowChangeStatu(data.data, 'DURUSBASLA')"
                          >
                            {{ $t("uts4.buttons.startDowntime") }}
                          </vs-button>

                          <vs-button
                            :disabled="requestModel.DURUM == ''"
                            v-if="data.data.SONDURUSRT == 'DB'"
                            style="padding: 2px"
                            class="w-full"
                            size="sm"
                            color="success"
                            @click="rowChangeStatu(data.data, 'DURUSSONLANDIR')"
                          >
                            {{ $t("uts4.buttons.finishDowntime") }}
                          </vs-button>
                        </div>
                      </template>
                    </DxDataGrid>
                  </div>
                </div>
                <!-- <div class="vx-row mt-3">
                  <div class="vx-col w-full lg:w-6/12">
                    <div class="vx-row mt-2">
                      <div class="vx-col w-full">
                        <h3 style="color: red">
                          {{ $t("uts4.labels.noteTitle") }}
                        </h3>
                      </div>
                    </div>
                    <div class="vx-row mt-2">
                      <div class="vx-col w-full">
                        <h5 style="color: red">
                          {{ notes }}
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div class="vx-col w-full lg:w-6/12">
                    <DxDataGrid
                      :data-source="vardiyaSource"
                      :no-data-text="$t('uts4.tables.noData')"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="14vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="145"
                        data-field="TARIH"
                        :caption="$t('uts4.tables.shift.date')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="VARDIYA"
                        :caption="$t('uts4.tables.shift.shift')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="TOPURT"
                        :caption="$t('uts4.tables.shift.totalProduction')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="120"
                        data-field="FIRE"
                        :caption="$t('uts4.tables.shift.scrap')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div> -->
                <!-- <div class="vx-row mt-2" style="height: 120px !important">
                  <div
                    class="vx-col w-full lg:w-3/12"
                    v-for="(resim, index) in images"
                    :key="index"
                  >
                    <img
                      :src="resim"
                      :alt="$t('uts4.labels.image')"
                      style="
                        height: 100px;
                        max-height: 100px;
                        object-fit: contain;
                        width: 100%;
                      "
                    />
                  </div>
                  <div
                    class="vx-col w-full lg:w-3/12"
                    style="margin-left: auto"
                  >
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-6/12">
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <h6 style="color: red">
                              {{ $t("uts4.labels.mouldCode") }}
                            </h6>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <p style="color: red">
                              {{ kalipAd }}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="vx-col w-full lg:w-6/12">
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <h6 style="color: red">
                              {{ $t("uts4.labels.address") }}
                            </h6>
                          </div>
                        </div>
                        <div class="vx-row">
                          <div class="vx-col w-full">
                            <p style="color: red">
                              {{ kalipAdres }}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> -->
                <div class="vx-row mt-4">
                  <div class="vx-col w-full">
                    <DxDataGrid
                      :data-source="detaySource"
                      :no-data-text="$t('uts4.tables.noData')"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="18vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="false" />

                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />
                      <DxColumnFixing :enabled="true" />
                      <DxColumnChooser :enabled="false" />
                      <DxGroupPanel :visible="false" />
                      <DxHeaderFilter :visible="false" />
                      <DxFilterRow :visible="false" />
                      <DxFilterPanel :visible="false" />
                      <DxGrouping :auto-expand-all="false" />

                      <DxColumn
                        :width="210"
                        data-field="R_KAYNAKKODU"
                        :caption="$t('uts4.tables.materialUsage.code')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="AD"
                        :caption="$t('uts4.tables.materialUsage.name')"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="125"
                        data-field="R_MIKTAR0"
                        :caption="$t('uts4.tables.materialUsage.usedQty')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="90"
                        data-field="STOK"
                        :caption="$t('uts4.tables.materialUsage.stock')"
                        data-type="number"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="75"
                        data-field="BR"
                        :caption="$t('uts4.tables.materialUsage.unit')"
                        :allow-editing="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="DEPO"
                        :caption="$t('uts4.tables.materialUsage.warehouse')"
                        :allow-editing="false"
                        :visible="true"
                      />

                      <DxColumn
                        data-field="ADRES"
                        :caption="$t('uts4.tables.materialUsage.address')"
                        :allow-editing="false"
                        :visible="true"
                      />
                    </DxDataGrid>
                  </div>
                </div>
                <div class="vx-row mt-4">
                  <div class="vx-col">
                    <DxDataGrid
                      :data-source="jobSource"
                      :no-data-text="$t('uts4.tables.noData')"
                      :show-borders="true"
                      :remote-operations="false"
                      :column-min-width="50"
                      :show-row-lines="true"
                      :word-wrap-enabled="false"
                      :row-alternation-enabled="false"
                      :allow-column-reordering="false"
                      :allow-column-resizing="false"
                      :column-auto-width="true"
                      column-resizing-mode="widget"
                      height="30vh"
                    >
                      <DxEditing
                        :allow-updating="false"
                        :allow-adding="false"
                        mode="cell"
                        :allow-deleting="false"
                        :use-icons="true"
                      />

                      <DxPaging :enabled="true" />
                      <DxPager
                        :show-page-size-selector="true"
                        :allowed-page-sizes="pageSizes"
                        :show-info="true"
                      />
                      <DxExport
                        :enabled="false"
                        :allow-export-selected-data="false"
                      />

                      <DxColumn
                        data-field="MPSNO"
                        :caption="$t('uts4.tables.jobs.workOrderNo')"
                        :allow-editing="false"
                        :visible="true"
                        :allow-sorting="false"
                      />
                      <DxColumn
                        :fixed="true"
                        :caption="$t('uts4.tables.jobs.status')"
                        cellTemplate="StatuTemplate"
                      ></DxColumn>

                      <template #StatuTemplate="{ data }">
                        <div class="flex flex-wrap">
                          <b-badge
                            pill
                            variant="danger"
                            v-if="data.data.DURUM == 0"
                          >
                            {{ $t("uts4.statuses.notRunning") }}
                          </b-badge>
                          <b-badge
                            pill
                            variant="success"
                            v-if="data.data.DURUM == 1"
                          >
                            {{ $t("uts4.statuses.running") }}
                          </b-badge>
                        </div>
                      </template>

                      <DxColumn
                        data-field="TARIH"
                        :caption="'TARİH'"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="VARDIYA"
                        :caption="$t('uts4.tables.jobs.vardiya')"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />
                      <DxColumn
                        :width="210"
                        data-field="KOD"
                        :caption="$t('uts4.tables.jobs.code')"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />

                      <DxColumn
                        data-field="AD"
                        :caption="$t('uts4.tables.jobs.name')"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />

                      <DxColumn
                        data-field="MPSMIK"
                        :caption="$t('uts4.tables.jobs.mpsQty')"
                        data-type="number"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />

                      <DxColumn
                        data-field="URTMIK"
                        :caption="$t('uts4.tables.jobs.prodQty')"
                        data-type="number"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />
                      <DxColumn
                        data-field="BAK"
                        :caption="$t('uts4.tables.jobs.balance')"
                        data-type="number"
                        :allow-editing="false"
                        :allow-sorting="false"
                        :visible="true"
                      />

                      <DxColumn
                        :width="90"
                        :fixed="true"
                        :caption="$t('uts4.tables.jobs.actions')"
                        fixedPosition="right"
                        cellTemplate="KartTemplate"
                      ></DxColumn>

                      <template #KartTemplate="{ data }">
                        <div class="flex flex-wrap" v-if="data.data.BAK > 0">
                          <vs-button
                            :disabled="requestModel.DURUM != ''"
                            class="w-full"
                            style="padding: 2px"
                            size="sm"
                            color="success"
                            @click="selectJob(data.data)"
                          >
                            {{ $t("uts4.buttons.select") }}
                          </vs-button>
                        </div>
                      </template>
                    </DxDataGrid>
                  </div>
                </div>
              </div>
              <div class="vx-col w-full lg:w-2/12">
                <div class="vx-row">
                  <div class="vx-col w-full">
                    <small>{{ $t("uts4.labels.status") }}</small>
                    <vs-textarea
                      style="color: red"
                      disabled
                      rows="2"
                      v-model="requestModel.STATU"
                    />
                  </div>
                </div>
                <div class="vx-row mt-1">
                  <div class="vx-col w-full mt-1">
                    <vs-button
                      style="height: 48px"
                      color="success"
                      class="w-full"
                      :disabled="isEmriBaslatDisabled"
                      @click="isEmriBaslat()"
                    >
                      {{ $t("uts4.buttons.startWorkOrder") }}
                    </vs-button>
                  </div>
                  <div class="vx-col w-full mt-1">
                    <vs-button
                      style="height: 48px"
                      color="black"
                      class="w-full"
                      :disabled="isEmriBitirDisabled"
                      @click="isEmriBitir()"
                    >
                      {{ $t("uts4.buttons.finishWorkOrder") }}
                    </vs-button>
                  </div>
                </div>
                <!-- <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      class="w-full"
                      color="warning"
                      @click="vardiyaBaslatBitir()"
                    >
                      {{ $t("uts4.buttons.startFinishShift") }}
                    </vs-button>
                  </div>
                </div> -->
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="success"
                      class="w-full"
                      @click="uretimGiris()"
                    >
                      {{ $t("uts4.buttons.productionEntry") }}
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <!-- <vs-button
                      style="height: 60px"
                      color="black"
                      class="w-full"
                      @click="uretimFireRapor()"
                    >
                      {{ $t("uts4.buttons.productionScrapReport") }}
                    </vs-button> -->
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="danger"
                      class="w-full"
                      @click="ekranTemizle()"
                    >
                      {{ $t("uts4.buttons.clearScreen") }}
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <!-- <vs-button
                      style="height: 60px"
                      color="dark"
                      class="w-full"
                      @click="kalitePage()"
                    >
                      {{ $t("uts4.buttons.qualityDataEntry") }}
                    </vs-button> -->
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <vs-button
                      style="height: 60px"
                      color="warning"
                      class="w-full"
                      @click="etiketleriGoruntule()"
                    >
                      {{ $t("uts4.buttons.labelOperations") }}
                    </vs-button>
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <!-- <vs-button
                      style="height: 60px"
                      color="blue"
                      class="w-full"
                      @click="() => (digerPopup = true)"
                    >
                      {{ $t("uts4.buttons.others") }}
                    </vs-button> -->
                  </div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full"></div>
                </div>
                <div class="vx-row mt-3">
                  <div class="vx-col w-full">
                    <div class="vx-row">
                      <div class="vx-col w-full">
                        <vs-input
                          class="w-full"
                          type="date"
                          :label="$t('uts4.labels.startDate')"
                          v-model="uts2BasTarih"
                        />
                      </div>
                      <div class="vx-col w-full mt-2">
                        <vs-input
                          class="w-full"
                          type="date"
                          :label="$t('uts4.labels.endDate')"
                          v-model="uts2BitTarih"
                        />
                      </div>
                      <div
                        class="vx-col w-full mt-3"
                        style="display: flex; justify-content: flex-end"
                      >
                        <vs-button
                          color="primary"
                          type="filled"
                          icon="icon-refresh-cw"
                          icon-pack="feather"
                          style="min-width: 48px"
                          @click="getJobs()"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.popups.operatorCount')"
            :active.sync="operatorPop"
          >
            <div class="vx-row mb-5">
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  type="number"
                  :label="$t('uts4.popups.operatorCount')"
                  v-model="requestModel.OPRTSAYI"
                />
              </div>
              <div class="vx-col w-full lg:w-3/12 mt-2">
                <vs-button
                  color="danger"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-5"
                  @click="isEmriBaslat()"
                >
                  {{ $t("uts4.popups.continue") }}
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.popups.operatorCount')"
            :active.sync="operatorPopVardiya"
          >
            <div class="vx-row mb-5">
              <div class="vx-col w-full lg:w-9/12">
                <vs-input
                  class="w-full"
                  type="number"
                  :label="$t('uts4.popups.operatorCount')"
                  v-model="requestModel.OPRTSAYI"
                />
              </div>
              <div class="vx-col w-full lg:w-3/12 mt-2">
                <vs-button
                  color="danger"
                  icon="icon-print"
                  icon-pack="feather"
                  class="w-full mt-5"
                  @click="vardiyaBaslatBitir()"
                >
                  {{ $t("uts4.popups.startShift") }}
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.popups.downtimeSelect')"
            :active.sync="durusPop"
          >
            <div class="vx-row mb-2">
              <div class="vx-col w-full">
                <label for="">{{ $t("uts4.popups.description") }}</label>
                <vs-textarea
                  height="120px"
                  placeholder=""
                  v-model="durusAciklama"
                />
              </div>
            </div>
            <div
              class="vx-row mb-5"
              style="max-height: 500px; overflow-y: auto"
            >
              <div class="vx-col w-full">
                <div class="grid grid-cols-4 gap-2">
                  <div v-for="(item, index) in durusTipleri" :key="index">
                    <vs-button
                      style="height: 90px"
                      color="danger"
                      class="w-full"
                      @click="sendDurus(item)"
                    >
                      {{ item.AD }}
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.popups.productionNotify1')"
            :active.sync="form1Modal"
          >
            <div
              class="vx-row"
              :style="`margin:0px;border-radius: 10px;border: 10px solid ${form1Color};`"
            >
              <div class="vx-col w-full p-3">
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <small for="">{{ $t("uts4.labels.scanBarcode") }}</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="formSearch()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        :placeholder="$t('uts4.placeholders.barcode')"
                        v-model="form1Barcode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="formSearch()"
                      />
                    </vx-input-group>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>{{ $t("uts4.popups.product") }}</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.KOD }}</h4>
                      </div>
                      <div class="vx-col lg:w-6/12">
                        <h4>{{ form1LastRead.AD }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>{{ $t("uts4.popups.serialNo") }}</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.SERINO }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>{{ $t("uts4.popups.chassisNo") }}</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.SASENO }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>{{ $t("uts4.popups.quantity") }}</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.MIK }}</h4>
                      </div>
                    </div>
                    <div class="vx-row mb-1">
                      <div class="vx-col lg:w-2/12">
                        <h4>{{ $t("uts4.popups.customer") }}</h4>
                      </div>
                      <div class="vx-col lg:w-3/12">
                        <h4>{{ form1LastRead.CHKODU }}</h4>
                      </div>
                      <div class="vx-col lg:w-6/12">
                        <h4>{{ form1LastRead.CHADI }}</h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="vx-row mt-2 mb-2">
                  <div class="vx-col lg:w-4/12">
                    <h2>
                      {{ $t("uts4.popups.scannedCount") }}
                      {{ form1List.length }}
                    </h2>
                  </div>
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="success"
                      class="w-full"
                      @click="form1Onayla()"
                    >
                      {{ $t("uts4.popups.confirm") }}
                    </vs-button>
                  </div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      @click="closeModal()"
                    >
                      {{ $t("uts4.buttons.exit") }}
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 60 !important; background-color: azure"
            class="holamundo"
            :title="$t('uts4.popups.subMaterialVerify')"
            :active.sync="form1AltModal"
          >
            <div
              class="vx-row"
              :style="`margin:0px;border-radius: 10px;border: 10px solid ${form1AltColor};`"
            >
              <div class="vx-col w-full p-3">
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h4>{{ $t("uts4.popups.codes") }} {{ form1AltKodlar }}</h4>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <small for="">{{ $t("uts4.labels.scanBarcode") }}</small>
                    <vx-input-group
                      class="mb-base"
                      prependClasses="border border-solid border-grey border-r-0"
                    >
                      <template slot="prepend">
                        <div class="prepend-text" @click="form1AltSearch()">
                          <a class="flex items-center text-sm">
                            <feather-icon
                              icon="SearchIcon"
                              svgClasses="w-5 h-5"
                            />
                          </a>
                        </div>
                      </template>
                      <vs-input
                        :placeholder="$t('uts4.placeholders.barcode')"
                        v-model="form1AltBarcode"
                        icon-no-border
                        class="w-full"
                        @keyup.enter="form1AltSearch()"
                      />
                    </vx-input-group>
                  </div>
                </div>

                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h2>{{ $t("uts4.popups.toScan") }} {{ form1AltToplam }}</h2>
                  </div>
                </div>
                <div class="vx-row mb-2">
                  <div class="vx-col w-full">
                    <h2>
                      {{ $t("uts4.popups.scannedCount") }}
                      {{ form1AltToplamOnay }}
                    </h2>
                  </div>
                </div>
                <div class="vx-row mt-2 mb-2">
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-4/12"></div>
                  <div class="vx-col lg:w-2/12"></div>
                  <div class="vx-col lg:w-2/12">
                    <vs-button
                      color="danger"
                      class="w-full"
                      @click="closeAltModal()"
                    >
                      {{ $t("uts4.popups.closeBtn") }}
                    </vs-button>
                  </div>
                </div>
              </div>
            </div>
          </vs-popup>
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.popups.productionNotify2')"
            :active.sync="form2SelectModal"
          >
            <div class="vx-row mb-2">
              <div class="vx-col w-full" style="text-align: center">
                <h2>{{ $t("uts4.popups.enterProductionInfo") }}</h2>
              </div>
            </div>
            <div class="vx-row mt-3 mb-5">
              <div class="vx-col w-full">
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>{{ $t("uts4.popups.mpsNoLabel") }}</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.EVRAKNO }}</h4>
                  </div>
                </div>
                <hr />
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>{{ $t("uts4.popups.codeLabel") }}</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.KOD }}</h4>
                  </div>
                  <div class="vx-col lg:w-6/12">
                    <h4>{{ form2SelectedRow.AD }}</h4>
                  </div>
                </div>
                <hr />
                <div class="vx-row mb-1">
                  <div class="vx-col lg:w-2/12">
                    <h4>{{ $t("uts4.popups.chassisLabel") }}</h4>
                  </div>
                  <div class="vx-col lg:w-3/12">
                    <h4>{{ form2SelectedRow.SASENO }}</h4>
                  </div>
                </div>
              </div>
            </div>
            <div class="vx-row mt-3 mb-5">
              <div class="vx-col lg:w-4/12">
                <vs-input
                  :label="$t('uts4.popups.quantityLabel')"
                  type="number"
                  v-model="form2Miktar"
                  class="w-full"
                />
              </div>
            </div>
            <div class="vx-row mt-5">
              <div class="vx-col w-full lg:w-3/12"></div>
              <div class="vx-col w-full lg:w-3/12"></div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button
                  color="success"
                  class="w-full"
                  @click="form2Onayla()"
                >
                  {{ $t("uts4.popups.confirm") }}
                </vs-button>
              </div>
              <div class="vx-col w-full lg:w-3/12">
                <vs-button color="danger" class="w-full" @click="closeModal()">
                  {{ $t("uts4.buttons.exit") }}
                </vs-button>
              </div>
            </div>
          </vs-popup>
          <!-- İş emri Seçim -->
          <vs-popup
            style="z-index: 50 !important"
            class="holamundo"
            :title="$t('uts4.tabs.workOrder')"
            :active.sync="jobsPopup"
            fullscreen
          >
            <div class="vx-row mb-2">
              <div class="vx-col w-full lg:w-1/12">
                <vs-button
                  block
                  color="dark"
                  class="w-full"
                  size="small"
                  icon-pack="feather"
                  icon="icon-arrow-left"
                  @click="jobsPopup = false"
                >
                  {{ $t("uts4.buttons.back") }}
                </vs-button>
              </div>
            </div>
            <div class="vx-row mb-2" style="height: 50vh">
              <div class="vx-col w-full">
                <b-tabs v-model="tabIndex">
                  <b-tab :title="$t('uts4.tabs.jobList')" active>
                    <div class="vx-row mt-2">
                      <div class="vx-col">
                        <DxDataGrid
                          :data-source="jobSource"
                          :no-data-text="$t('uts4.tables.noData')"
                          :show-borders="true"
                          :remote-operations="false"
                          :column-min-width="50"
                          :show-row-lines="true"
                          :word-wrap-enabled="false"
                          :row-alternation-enabled="false"
                          :allow-column-reordering="false"
                          :allow-column-resizing="false"
                          :column-auto-width="true"
                          column-resizing-mode="widget"
                          height="40vh"
                        >
                          <DxEditing
                            :allow-updating="false"
                            :allow-adding="false"
                            mode="cell"
                            :allow-deleting="false"
                            :use-icons="true"
                          />

                          <DxPaging :enabled="true" />
                          <DxPager
                            :show-page-size-selector="true"
                            :allowed-page-sizes="pageSizes"
                            :show-info="true"
                          />
                          <DxExport
                            :enabled="false"
                            :allow-export-selected-data="false"
                          />

                          <DxColumn
                            :width="105"
                            data-field="SATIRNO"
                            :caption="$t('uts4.tables.jobs.rowNo')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="105"
                            data-field="MPSNO"
                            :caption="$t('uts4.tables.jobs.workOrderNo')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="120"
                            :fixed="true"
                            :caption="$t('uts4.tables.jobs.status')"
                            cellTemplate="StatuTemplate"
                          ></DxColumn>

                          <template #StatuTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <b-badge
                                pill
                                variant="danger"
                                v-if="data.data.DURUM == 0"
                              >
                                {{ $t("uts4.statuses.notRunning") }}
                              </b-badge>
                              <b-badge
                                pill
                                variant="success"
                                v-if="data.data.DURUM == 1"
                              >
                                {{ $t("uts4.statuses.running") }}
                              </b-badge>
                            </div>
                          </template>
                          <DxColumn
                            :width="120"
                            data-field="KOD"
                            :caption="$t('uts4.tables.jobs.code')"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            data-field="MKOD"
                            :caption="$t('uts4.tables.jobs.customerCode')"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            data-field="AD"
                            :caption="$t('uts4.tables.jobs.name')"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="VRDURT"
                            :caption="$t('uts4.tables.jobs.vrProd')"
                            data-type="number"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="MPSMIK"
                            :caption="$t('uts4.tables.jobs.mpsQty')"
                            data-type="number"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            :width="75"
                            data-field="URTMIK"
                            :caption="$t('uts4.tables.jobs.prodQty')"
                            data-type="number"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            :width="75"
                            data-field="BAK"
                            :caption="$t('uts4.tables.jobs.balance')"
                            data-type="number"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />
                          <DxColumn
                            data-field="ACK"
                            :caption="$t('uts4.tables.jobs.description')"
                            :allow-editing="false"
                            :allow-sorting="false"
                            :visible="true"
                          />

                          <DxColumn
                            :width="120"
                            :fixed="true"
                            :caption="$t('uts4.tables.jobs.actions')"
                            fixedPosition="right"
                            cellTemplate="KartTemplate"
                          ></DxColumn>

                          <template #KartTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <vs-button
                                :disabled="requestModel.DURUM != ''"
                                class="w-full"
                                style="padding: 2px"
                                size="sm"
                                color="success"
                                @click="selectJob(data.data)"
                              >
                                {{ $t("uts4.buttons.select") }}
                              </vs-button>
                            </div>
                          </template>
                        </DxDataGrid>
                      </div>
                    </div>
                  </b-tab>
                  <b-tab :title="$t('uts4.tabs.allJobs')">
                    <div class="vx-row mt-2">
                      <div class="vx-col lg:w-3/12">
                        <vs-input
                          v-model="allJobBarcode"
                          :label="$t('uts4.buttons.search')"
                          class="w-full"
                        >
                        </vs-input>
                      </div>
                      <div class="vx-col lg:w-2/12 mt-2">
                        <vs-button @click="jobSearch()" class="w-full mt-6">
                          {{ $t("uts4.buttons.search") }}
                        </vs-button>
                      </div>
                      <div class="vx-col lg:w-7/12"></div>
                    </div>
                    <div class="vx-row mt-2">
                      <div class="vx-col">
                        <DxDataGrid
                          :data-source="allJobSource"
                          :no-data-text="$t('uts4.tables.noData')"
                          :show-borders="true"
                          :remote-operations="false"
                          :column-min-width="50"
                          :show-row-lines="true"
                          :word-wrap-enabled="false"
                          :row-alternation-enabled="false"
                          :allow-column-reordering="false"
                          :allow-column-resizing="false"
                          :column-auto-width="true"
                          column-resizing-mode="widget"
                          height="40vh"
                        >
                          <DxEditing
                            :allow-updating="false"
                            :allow-adding="false"
                            mode="cell"
                            :allow-deleting="false"
                            :use-icons="true"
                          />

                          <DxPaging :enabled="true" />
                          <DxPager
                            :show-page-size-selector="true"
                            :allowed-page-sizes="pageSizes"
                            :show-info="true"
                          />
                          <DxExport
                            :enabled="false"
                            :allow-export-selected-data="false"
                          />
                          <DxColumnFixing :enabled="false" />
                          <DxColumnChooser :enabled="false" />
                          <DxGroupPanel :visible="false" />
                          <DxHeaderFilter :visible="false" />
                          <DxFilterRow :visible="false" />
                          <DxFilterPanel :visible="false" />
                          <DxGrouping :auto-expand-all="false" />

                          <DxColumn
                            :width="105"
                            data-field="MPSNO"
                            :caption="$t('uts4.tables.allJobs.workOrderNo')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="120"
                            data-field="KOD"
                            :caption="$t('uts4.tables.allJobs.code')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            data-field="AD"
                            :caption="$t('uts4.tables.allJobs.name')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="105"
                            data-field="PLN"
                            :caption="$t('uts4.tables.allJobs.printCount')"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            data-field="TOPMPSMIK"
                            :caption="$t('uts4.tables.allJobs.totalMpsQty')"
                            data-type="number"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            data-field="TOPURTMIK"
                            :caption="$t('uts4.tables.allJobs.totalProdQty')"
                            data-type="number"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />
                          <DxColumn
                            :width="90"
                            data-field="URT"
                            :caption="$t('uts4.tables.allJobs.prodQty')"
                            data-type="number"
                            :allow-editing="false"
                            :visible="true"
                            :allow-sorting="false"
                          />

                          <DxColumn
                            :width="120"
                            :fixed="true"
                            :caption="$t('uts4.tables.allJobs.actions')"
                            fixedPosition="right"
                            cellTemplate="KartTemplate"
                          ></DxColumn>

                          <template #KartTemplate="{ data }">
                            <div class="flex flex-wrap">
                              <vs-button
                                :disabled="requestModel.DURUM != ''"
                                class="w-full"
                                style="padding: 2px"
                                size="sm"
                                color="success"
                                @click="selectJob(data.data)"
                              >
                                {{ $t("uts4.buttons.select") }}
                              </vs-button>
                            </div>
                          </template>
                        </DxDataGrid>
                      </div>
                    </div>
                  </b-tab>
                </b-tabs>
              </div>
            </div>
          </vs-popup>
        </div>
      </b-tab>

      <b-tab :title="$t('uts4.tabs.productionScrapReport')">
        <div class="vx-row mt-3">
          <div class="vx-col w-full">
            <rapor-Screen @some-event="backButton" />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.qualityPlan')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="kaliteModel">
          <div class="vx-col w-full">
            <kalite-Plan
              @some-event="backButton"
              :makine="kaliteModel"
              :mps="kaliteMPS"
              :ikaz="kaliteIkaz"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.qualityReport')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="kaliteRaporModel">
          <div class="vx-col w-full">
            <kalite-Rapor
              @some-event="backButton"
              :makine="kaliteRaporModel"
              :mps="kaliteRaporMPS"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.productTree')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="urunAgaciMakine">
          <div class="vx-col w-full">
            <urun-agaci
              @some-event="backButton"
              :makine="urunAgaciMakine"
              :mps="urunAgaciMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.rejectNotification')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <red-bildirimi @some-event="backButton" />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.productionNotification')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="uretimMakine">
          <div class="vx-col w-full">
            <uretim-Bildirimi
              @some-event="backButton"
              :makine="uretimMakine"
              :mps="uretimMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.labelSplit')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="bolmeEtiket">
          <div class="vx-col w-full">
            <etiket-bolme @some-event="backButton" :makine="bolmeEtiket" />
          </div>
        </div>
      </b-tab>
      <b-tab :title="$t('uts4.tabs.labelView')" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="etiketGoruntuleTezgah">
          <div class="vx-col w-full">
            <etiket-goruntule
              @some-event="backButton"
              :makine="etiketGoruntuleTezgah"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.productFind')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="urunBulTransferTezgah">
            <urun-bul
              @some-event="backButton"
              :makine="urunBulTransferTezgah"
              :veri="urunBulTransferSatirlar"
            />
          </div>
        </div>
      </b-tab>
      <b-tab :title="$t('uts4.tabs.workOrder')" title-link-class="disabled-tab">
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="isEmriDetayMakine">
            <is-emri-detay
              @some-event="backButton"
              :makine="isEmriDetayMakine"
              :veri="isEmriDetayMps"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.systemEffect')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="etiketYazdirmaMakine">
            <etiket-yazdirma
              @some-event="backButton"
              :makine="etiketYazdirmaMakine"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.autonomous')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full" v-if="otobakimMakine">
            <otonom-bakim
              @some-event="backButton"
              :makine="otobakimMakine"
              :veri="otobakimMps"
              :degerler="otobakimBilgi"
            />
          </div>
        </div>
      </b-tab>
      <b-tab
        :title="$t('uts4.tabs.correction')"
        title-link-class="disabled-tab"
      >
        <div class="vx-row mt-2">
          <div class="vx-col w-full lg:w-1/12">
            <vs-button
              block
              @click="backButton()"
              color="dark"
              class="w-full"
              size="small"
              icon-pack="feather"
              icon="icon-arrow-left"
            >
              {{ $t("uts4.buttons.back") }}
            </vs-button>
          </div>
        </div>
        <div class="vx-row mt-2" v-if="tahsisMakine">
          <div class="vx-col w-full">
            <tahsis-ekrani @some-event="backButton" :makine="tahsisMakine" />
          </div>
        </div>
      </b-tab>
    </b-tabs>
    <vs-popup
      :title="$t('uts4.popups.materialTransfer')"
      :active.sync="malzemePopup"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-7/12">
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.labels.scanBarcode") }}</small>
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text" @click="malzemeListele()">
                    <a class="flex items-center text-sm">
                      <feather-icon icon="SearchIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-input
                  :placeholder="$t('uts4.placeholders.barcode')"
                  v-model="malzemeForm.barcode"
                  icon-no-border
                  class="w-full"
                  @keyup.enter="malzemeListele()"
                />
              </vx-input-group>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.materialCode") }}</small>
              <vs-input
                v-model="malzemeForm.malzKod"
                style="color: red"
                disabled
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.materialName") }}</small>
              <vs-input
                v-model="malzemeForm.malzAd"
                disabled
                style="color: red"
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.serialNoLabel") }}</small>
              <vs-input
                v-model="malzemeForm.seriNo"
                disabled
                class="w-full"
                style="color: red"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.lotNo") }}</small>
              <vs-input
                v-model="malzemeForm.lotNo"
                disabled
                class="w-full"
                style="color: red"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.stageCode") }}</small>
              <vs-input
                v-model="malzemeForm.asamaKod"
                disabled
                style="color: red"
                class="w-full"
              ></vs-input>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full">
              <small for="">{{ $t("uts4.popups.quantityLabel") }}</small>
              <vs-input
                v-model="malzemeForm.miktar"
                disabled
                type="number"
                class="w-full"
              ></vs-input>
            </div>
          </div>
        </div>
        <div class="vx-col w-full lg:w-1/12"></div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-button
            style="height: 60px"
            color="success"
            class="w-full"
            @click="malzemeTransferSend()"
          >
            {{ $t("uts4.popups.materialTransferDo") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="fullscreen"
      :title="$t('uts4.popups.otherButtons')"
      :active.sync="digerPopup"
    >
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="malzemeTransfer()"
          >
            {{ $t("uts4.popups.materialTransferBtn") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="urunAgaciGetir()"
          >
            {{ $t("uts4.popups.viewProductTree") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="redBildirimMethod()"
          >
            {{ $t("uts4.popups.rejectNotifyWarehouseTransfer") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="etiketBolmeMethod()"
          >
            {{ $t("uts4.popups.labelSplitBtn") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="tahsisMethod()"
          >
            {{ $t("uts4.popups.correctionBtn") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="etiketYazdirmaSayfasi()"
          >
            {{ $t("uts4.popups.systemLabelPrint") }}
          </vs-button>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="kaliteRapor()"
          >
            {{ $t("uts4.popups.qualityReportBtn") }}
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            style="height: 60px"
            color="danger"
            class="w-full"
            @click="urunBulTransfer()"
          >
            {{ $t("uts4.popups.productFindTransfer") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      :title="$t('uts4.popups.operatorSelect')"
      :active.sync="operatorPopup"
    >
      <div class="vx-row mt-2 mb-6" style="height: 40vh">
        <div class="vx-col w-full lg:w-2/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <small>{{ $t("uts4.placeholders.operator") }}</small>

          <v-select
            class="w-full"
            :label="$t('uts4.tables.main.code')"
            :filterable="false"
            :options="kontrolEdenler"
            v-model="operatorSecim"
            :reduce="(item) => item.KOD"
            :getOptionLabel="(kontrolEdenler) => kontrolEdenler.KOD"
            @search="onSearch"
          >
            <template slot="no-options">{{
              $t("uts4.popups.searchPlaceholder")
            }}</template>

            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
            </template>

            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.KOD }} - {{ option.AD }}
              </div>
            </template>
          </v-select>
        </div>
        <div class="vx-col w-full lg:w-4/12 mt-4">
          <vs-button
            style="height: 40px"
            color="dark"
            class="w-full"
            @click="operatorOnay()"
          >
            {{ $t("uts4.popups.selectOperator") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup :title="$t('uts4.popups.errorMessage')" :active.sync="ikazPopup">
      <div class="vx-row mt-2 mb-6" style="height: 30vh">
        <div class="vx-col w-full mt-4">
          <h4 style="color: red">{{ ikazHataMsg }}</h4>
        </div>
      </div>
      <div class="vx-row mt-2 mb-6">
        <div class="vx-col w-full mt-4">
          <vs-button
            style="height: 40px"
            color="dark"
            class="w-full"
            @click="() => (ikazPopup = false)"
          >
            {{ $t("uts4.buttons.close") }}
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxSelection,
  DxGroupPanel,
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
  DxEditing,
  DxPopup,
  DxLookup,
  DxForm,
  DxPaging,
  DxSearchPanel,
  DxFilterBuilderPopup,
  DxScrolling,
  DxRequiredRule,
  DxEmailRule,
  DxPatternRule,
  DxAsyncRule,
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import { BTabs, BTab } from "bootstrap-vue";
import DxButton from "devextreme-vue/button";
import { DxItem } from "devextreme-vue/form";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import raporScreen from "./UTS4Component/urtFireRapor.vue";
import kalitePlan from "./UTS4Component/kalitePlani.vue";
import kaliteRapor from "./UTS4Component/kaliteRapor.vue";
import urunAgaci from "./UTS4Component/urunAgaci.vue";
import redBildirimi from "./UTS4Component/redBildirimi.vue";
import uretimBildirimi from "./UTS4Component/uretimBildirimi.vue";
import etiketBolme from "./UTS4Component/etiketBolme.vue";
import etiketGoruntule from "./UTS4Component/etiketGoruntule.vue";
import otonomBakim from "./UTS4Component/otonomBakim.vue";
import isEmriDetay from "./UTS4Component/isEmriDetay.vue";
import urunBul from "./UTS4Component/urunBul.vue";
import vSelect from "vue-select";
import etiketYazdirma from "./UTS4Component/etiketYazdirma.vue";
import tahsisEkrani from "./UTS4Component/tahsisEkrani.vue";
import uts4Messages from "@/views/Languages/Uts4.js";
export default {
  components: {
    otonomBakim,
    tahsisEkrani,
    vSelect,
    etiketYazdirma,
    urunBul,
    isEmriDetay,
    etiketGoruntule,
    etiketBolme,
    uretimBildirimi,
    redBildirimi,
    urunAgaci,
    kaliteRapor,
    kalitePlan,
    raporScreen,
    BTabs,
    BTab,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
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
    DxEditing,
    DxPopup,
    DxLookup,
    DxForm,
    DxPaging,
    DxSearchPanel,
    DxFilterBuilderPopup,
    DxScrolling,
    DxRequiredRule,
    DxEmailRule,
    DxPatternRule,
    DxAsyncRule,
    ArrayStore,
    DataSource,
    DxItem,
    DxButton,
    notify,
    moment,
  },
  data() {
    return {
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      detaySource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      vardiyaSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      allJobSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      jobSource: new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      }),
      user: null,
      barcodeCode: "",
      requestModel: {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      },
      //
      activeTabIndex: 0,
      hideTabHeaders: false,
      allJobBarcode: "",
      jobsPopup: false,
      images: [],
      kalipAdres: "",
      kalipAd: "",
      tabIndex: 0,
      operatorPop: false,
      operatorPopVardiya: false,
      durusTipleri: [],
      durusPop: false,
      durusAciklama: "",
      durusSatir: null,
      vardiyaSatir: null,

      form1Modal: false,
      mpsNos: "",
      form1Barcode: "",
      form1List: [],
      form1Color: "#ffffff",
      form1LastRead: {
        KOD: "",
        AD: "",
        SERINO: "",
        SASENO: "",
        MIK: "",
        CHKODU: "",
        CHADI: "",
      },
      form1AltList: [],
      readProd: null,
      form1AltKodlar: "",
      form1AltToplam: 0,
      form1AltToplamOnay: 0,
      form1AltModal: false,
      form1AltBarcode: "",
      form1AltColor: "#ffffff",
      //
      form2Modal: false,
      form2SelectModal: false,
      form2SelectedRow: {
        EVRAKNO: "",
        KOD: "",
        AD: "",
        OPKOD: "",
        JOBNO: "",
        EKRANSIRA: 0,
        SASENO: "",
        TOPLAM: 0,
        TOPURT: 0,
        TOPFIRE: 0,
        BAKIYE: 0,
        SONDURUSRT: "",
        SONDURUSRT: "",
        ALTID: 0,
        GROUPID: 0,
        VARDIYA: "",
        DURUSID: 0,
        DURMA_SEBEBI: "",
        ID: "",
      },
      form2Miktar: 0,
      //Kalite Ekranı
      kaliteModel: null,
      kaliteIkaz: false,
      kaliteMPS: null,
      kaliteRaporModel: null,
      kaliteRaporMPS: null,
      // Diğer
      digerPopup: false,
      //
      malzemePopup: false,
      malzemeForm: {
        barcode: "",
        malzKod: "",
        malzAd: "",
        seriNo: "",
        lotNo: "",
        asamaKod: "",
        miktar: 0,
      },
      urunAgaciMakine: null,
      urunAgaciMps: null,
      //
      uretimMakine: null,
      uretimMps: null,
      //
      bolmeEtiket: null,
      //

      etiketGoruntuleTezgah: null,
      urunBulTransferTezgah: null,
      urunBulTransferSatirlar: null,
      //
      operatorPopup: false,
      kontrolEdenler: [],
      operatorSecim: null,
      //
      isEmriDetayMakine: null,
      isEmriDetayMps: null,
      //
      etiketYazdirmaMakine: null,
      //
      ikazMusteriBut: false,
      ikazHataMsg: "",
      ikazPopup: false,
      //
      otobakimMakine: null,
      otobakimMps: null,
      otobakimBilgi: null,
      //
      tahsisMakine: null,
      // Uts2IsListesi filtre tarihleri (input: YYYY-MM-DD, sorgu: YYYY/MM/DD)
      uts2BasTarih: "",
      uts2BitTarih: "",
      tezgahlar: [],
    };
  },
  created() {
    if (this.$i18n && uts4Messages) {
      Object.keys(uts4Messages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(locale, uts4Messages[locale]);
      });
    }

    this.duruslariGetir();
    this.tezgahListesiGetir();
    this.user = JSON.parse(localStorage.getItem("UserData"));

    const today = this.getTodayIsoDate();
    this.uts2BasTarih = today;
    this.uts2BitTarih = today;
    this.$nextTick(() => this.getJobs());
  },
  computed: {
    isEmriGridSatirSayisi() {
      try {
        const store = this.dataSource && this.dataSource.store();
        const arr = store && store._array;
        return arr ? arr.length : 0;
      } catch (e) {
        return 0;
      }
    },
    isEmriAcikDurusVar() {
      try {
        const store = this.dataSource && this.dataSource.store();
        const arr = store && store._array;
        if (!arr) return false;
        return arr.some((x) => x.SONDURUSRT === "DB");
      } catch (e) {
        return false;
      }
    },
    isEmriCalisiyor() {
      const d = this.requestModel.DURUM;
      return d === "OB" || d === "VB" || d === "DS";
    },
    isEmriDurumEngelli() {
      const d = this.requestModel.DURUM;
      return d === "VS" || d === "DB";
    },
    isEmriBaslatDisabled() {
      if (!this.requestModel.TEZGAHKOD) return true;
      if (this.isEmriDurumEngelli) return true;
      if (this.isEmriCalisiyor) return true;
      if (this.isEmriAcikDurusVar) return true;
      if (this.isEmriGridSatirSayisi === 0) return true;
      return false;
    },
    isEmriBitirDisabled() {
      if (!this.requestModel.TEZGAHKOD) return true;
      if (this.isEmriDurumEngelli) return true;
      if (!this.isEmriCalisiyor) return true;
      if (this.isEmriAcikDurusVar) return true;
      return false;
    },
  },
  methods: {
    onTezgahSelected(value) {
      // `listele()` barcodeCode üzerinden çalışıyor; select ile seçileni buraya taşıyoruz.
      this.barcodeCode = value || this.requestModel.TEZGAHKOD || "";
      return this.listele();
    },
    async tezgahListesiGetir() {
      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "TezgahListesiGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.tezgahlar = satirlar;
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("tezgahPlanlama.messages.errorTitle"),
            text:
              (error.response &&
                error.response.data &&
                error.response.data.Message) ||
              this.$t("tezgahPlanlama.messages.apiGeneralError"),
            color: "red",
            position: "top-center",
          });
        });
    },
    getTodayIsoDate() {
      const d = new Date();
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    },
    toYyyyMmDdSlash(isoDate) {
      // input: YYYY-MM-DD  -> output: YYYY/MM/DD
      if (!isoDate) return "";
      return isoDate.replaceAll("-", "/");
    },
    async personelAuto() {
      this.kriterler1 = {
        queryKey: "Uts4GetGeneralOperator",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);
      if (sorguSonucu.length > 0) {
        var personel = sorguSonucu[0];
        return personel;
      } else {
        return null;
      }
    },
    async vardiyaAuto() {
      this.kriterler1 = {
        queryKey: "Uts4GetVardiya",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);
      if (sorguSonucu.length > 0) {
        var vardiya = sorguSonucu[0];
        return vardiya;
      } else {
        return null;
      }
    },

    async getHataGoster() {
      this.ikazPopup = true;
    },
    async getHataGetir(tur) {
      var satirlar = this.dataSource.store()._array;

      this.$vs.loading();
      this.ikazHataMsg = "";
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satirlar[0].EVRAKNO,
        metin3: tur.toString(),
        queryKey: "Uts2GetHataBildirim",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              if (satir != null) {
                if (satir.HATA != "") {
                  this.ikazMusteriBut = true;
                  this.ikazHataMsg = satir.HATA;
                  if (satir.TOMAIL != "" && satir.HATA != "") {
                    this.ikazPopup = true;
                    this.ikazHataMsg = satir.HATA;
                    this.sendMail(satir.TOMAIL, satir.BASLIK, satir.HATA);
                  }
                } else if (satir.HATA == "") {
                  this.ikazMusteriBut = false;
                }
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async sendMail(toMail, baslik, body) {
      this.kriterler1 = {
        metin1: toMail,
        metin2: "",
        metin3: "",
        metin4: baslik,
        metin5: body,
        queryKey: "Uts2MailGonder",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          console.log(res);
        });
    },
    async tahsisMethod() {
      this.tahsisMakine = this.requestModel;
      this.activeTabIndex = 13;
      this.digerPopup = false;
    },
    async etiketYazdirmaSayfasi() {
      this.etiketYazdirmaMakine = this.requestModel;

      this.activeTabIndex = 11;
      this.digerPopup = false;
    },
    async isEmriDetay() {
      this.isEmriDetayMakine = this.requestModel;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.isEmriDetayMps = satirlar[0];
      }
      this.activeTabIndex = 10;
      this.digerPopup = false;
    },
    //
    async operatorOnay() {
      this.barcodeCode = this.operatorSecim;
      this.listele();
      this.operatorPopup = false;
    },
    async operatorSec() {
      this.operatorPopup = true;
      this.operatorSecim = null;
    },
    onSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.search(loading, search);
      }
    },
    search(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2OprtList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.kontrolEdenler = JSON.parse(res.data.data.dataJson);

          loading(false);
        });
    },
    //
    async redBildirimMethod() {
      this.digerPopup = false;
      this.activeTabIndex = 5;
    },

    async urunAgaciGetir() {
      this.digerPopup = false;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.activeTabIndex = 4;
        this.urunAgaciMakine = this.requestModel;
      } else {
        this.urunAgaciMps = satirlar[0];
        this.urunAgaciMakine = this.requestModel;
        this.activeTabIndex = 4;
      }
    },
    async malzemeTransferSend() {
      if (this.malzemeForm.seriNo == "" || this.malzemeForm.seriNo == null) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.serialCannotBeEmpty"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.mpsCannotBeEmpty"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("uts4.dialogs.transferTitle"),
        text: this.$t("uts4.messages.materialTransferConfirm"),
        acceptText: this.$t("uts4.dialogs.accept"),
        cancelText: this.$t("uts4.dialogs.cancel"),
        accept: async () => {
          this.$vs.loading();
          var jsonmodel = {
            TEZGAH: this.requestModel.TEZGAHKOD,
            MPSNO: satirlar[0].EVRAKNO,
            SERINO: this.malzemeForm.seriNo,
          };

          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "PLS-082",
            JsonParams: jsonconvert,
            MacroKey: "Uts2MlzTransfer",
          };
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: this.$t("uts4.messages.successTitle"),
                  text: this.$t("uts4.messages.operationSuccess"),
                  color: "success",
                  position: "top-center",
                });
                this.malzemePopup = false;

                this.barcodeCode = this.requestModel.TEZGAHKOD;
                await this.listele();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: this.$t("uts4.messages.errorTitle"),
                  text:
                    this.$t("uts4.messages.operationError") + response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text:
                  this.$t("uts4.messages.operationErrorWithMsg") +
                  " " +
                  response.message,
                color: "danger",
                position: "top-center",
              });
            });

          this.$vs.loading.close();
        },
      });
    },
    async malzemeListele() {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: this.malzemeForm.barcode,
        queryKey: "Uts2MlzTrsStok01Getir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              this.malzemeForm.asamaKod = satir.ASAMA;
              this.malzemeForm.miktar = satir.MIKTAR;
              this.malzemeForm.lotNo = satir.LOTNO;
              this.malzemeForm.malzKod = satir.KOD;
              this.malzemeForm.malzAd = satir.AD;
              this.malzemeForm.seriNo = satir.SERINO;
              this.malzemeForm.barcode = "";
            } else {
              this.malzemeForm = {
                barcode: "",
                malzKod: "",
                malzAd: "",
                seriNo: "",
                lotNo: "",
                asamaKod: "",
                miktar: 0,
              };
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async malzemeTransfer() {
      this.digerPopup = false;
      this.malzemeForm = {
        barcode: "",
        malzKod: "",
        malzAd: "",
        seriNo: "",
        lotNo: "",
        asamaKod: "",
        miktar: 0,
      };
      this.malzemePopup = true;
      //Uts2MlzTrsStok01Getir
    },
    //
    async urunBulTransfer() {
      this.urunBulTransferTezgah = this.requestModel;
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.urunBulTransferSatirlar = satirlar[0];
      }

      this.digerPopup = false;
      this.activeTabIndex = 9;
    },
    async kaliteRapor() {
      var satirlar = this.dataSource.store()._array;
      if (satirlar.length == 0) {
        this.digerPopup = false;
        this.activeTabIndex = 3;
        this.kaliteRaporModel = this.requestModel;
      } else {
        this.kaliteRaporMPS = satirlar[0];
        this.kaliteRaporModel = this.requestModel;
        this.digerPopup = false;
        this.activeTabIndex = 3;
      }
    },
    async kalitePage() {
      // kalite sayfasına gitme
      if (
        this.requestModel.DURUM == "OS" ||
        this.requestModel.DURUM == "VS" ||
        this.requestModel.DURUM == null ||
        this.requestModel.DURUM == ""
      ) {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.machineNotRunning"),
          color: "warning",
          position: "top-center",
        });
        return;
      } else {
        var satirlar = this.dataSource.store()._array;
        if (satirlar.length == 0) {
          this.$vs.notify({
            title: this.$t("uts4.messages.warningTitle"),
            text: this.$t("uts4.messages.mpsNotFound"),
            color: "warning",
            position: "top-center",
          });
          return;
        } else {
          this.kaliteMPS = satirlar[0];
          this.kaliteModel = this.requestModel;
          this.kaliteIkaz = this.ikazMusteriBut;
          this.activeTabIndex = 2;
        }
      }
    },
    // Etiket İşlemleri
    async etiketleriGoruntule() {
      //
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.machineCannotBeEmpty"),
          color: "warning",
          position: "top-center",
        });
        return;
      }
      // if (
      //   this.requestModel.DURUM !== "OB" &&
      //   this.requestModel.DURUM !== "VB"
      // ) {
      //   this.$vs.notify({
      //     title: this.$t("uts4.messages.warningTitle"),
      //     text: "Tezgah Çalışır Durumda Olmalı..!",
      //     color: "warning",
      //     position: "top-center",
      //     time: 4000,
      //   });
      //   return;
      // }
      this.etiketGoruntuleTezgah = this.requestModel;
      this.activeTabIndex = 8;
    },
    // Etiket İşlemleri
    // İş Emri Seçme
    async getJobs() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.jobSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
        return;
      }
      this.$vs.loading();
      this.allJobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.allJobBarcode = "";
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: this.toYyyyMmDdSlash(this.uts2BasTarih),
        metin3: this.toYyyyMmDdSlash(this.uts2BitTarih),
        queryKey: "Uts2IsListesi",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.loading.close();
          this.jobSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          //this.tabIndex = 0;
          //this.jobsPopup = true;
          this.jobSource.reload();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async jobSearch() {
      this.$vs.loading();
      this.allJobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: this.allJobBarcode,
        queryKey: "Uts2MpsBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.$vs.loading.close();
          this.allJobSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.allJobBarcode = "";
          this.allJobSource.reload();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async selectJob(satir) {
      await this.operasyonKontrol(satir.MPSNO, this.requestModel.TEZGAHKOD);
      this.jobsPopup = false;
    },
    // Aktivite Methodları
    async isEmriOrtakKontroller() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.machineInfoCannotBeEmpty"),
          color: "danger",
          position: "top-center",
        });
        return null;
      }

      if (this.requestModel.PERSKOD == "") {
        var personel = await this.personelAuto();

        if (personel != null) {
          this.requestModel.PERSKOD = personel.PERSKOD;
          this.requestModel.PERSAD = personel.PERSAD;
        } else {
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: this.$t("uts4.messages.personnelInfoCannotBeEmpty"),
            color: "danger",
            position: "top-center",
          });
          return null;
        }
      }

      if (this.requestModel.VARD == "") {
        var vardiya = await this.vardiyaAuto();
        if (vardiya != null) {
          this.requestModel.VARD = vardiya.VARDIYA;
        } else {
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: this.$t("uts4.messages.shiftInfoCannotBeEmpty"),
            color: "danger",
            position: "top-center",
          });
          return null;
        }
      }

      if (this.requestModel.DURUM == "VS" || this.requestModel.DURUM == "DB") {
        return null;
      }

      this.requestModel.OPRTSAYI = 1;
      if (this.requestModel.OPRTSAYI == 0) {
        return null;
      }
      this.operatorPop = false;

      if (this.requestModel.OPRTSAYI == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.operatorCountCannotBeEmpty"),
          color: "danger",
          position: "top-center",
        });
        return null;
      }

      var satirlar = this.dataSource.store()._array;
      var durusKontrol = satirlar.filter((x) => x.SONDURUSRT == "DB");
      if (durusKontrol.length > 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.finishDowntimesFirst"),
          color: "danger",
          position: "top-center",
        });
        return null;
      }

      return satirlar;
    },
    async isEmriBaslat() {
      var satirlar = await this.isEmriOrtakKontroller();
      if (!satirlar) {
        return;
      }

      if (satirlar.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.noWorkOrderSelectedToStart"),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      var tezgahAktifJob = await this.getRunWork(this.requestModel.TEZGAHKOD);
      if (tezgahAktifJob.length > 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.cannotRunMultipleWorkOrders"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("uts4.dialogs.startWorkOrder"),
        text: this.$t("uts4.dialogs.startWorkOrderConfirm"),
        acceptText: this.$t("uts4.dialogs.start"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          this.$vs.loading();

          var syc = await this.sayac();
          this.requestModel.SAYAC = syc.toString();

          var req = {
            queryKey: "Uts2IsemriBaslat",
            args: [
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@ILKISEMRI",
                value: satirlar[0].EVRAKNO.toString().padStart(10, " "),
              },
              {
                key: "@ILKISJOBNO",
                value: satirlar[0].JOBNO.toString().padStart(16, " "),
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYONKOD",
                value: satirlar[0].OPKOD.trim(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@SATIRSAYISI",
                value: satirlar.length.toString(),
              },
              {
                key: "@SATIRLAR",
                value: JSON.stringify(satirlar),
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.altMalzemeGetir();
                  this.getJobs();
                  this.$vs.loading.close();
                  var tur = 1;
                  this.getHataGetir(tur);
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async isEmriBitir() {
      var satirlar = await this.isEmriOrtakKontroller();
      if (!satirlar) {
        return;
      }

      var tezgahAktifJob = await this.getRunWork(this.requestModel.TEZGAHKOD);
      if (tezgahAktifJob.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.machineNotRunning"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      if (satirlar.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.noWorkOrderSelectedToStart"),
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("uts4.dialogs.finishWorkOrder"),
        text: this.$t("uts4.dialogs.finishWorkOrderConfirm"),
        acceptText: this.$t("uts4.dialogs.finish"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          var listeTezgah = this.requestModel.TEZGAHKOD;
          this.$vs.loading();
          var req = {
            queryKey: "Uts1IsEmriBitir",
            args: [
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSNO",
                value: satirlar[0].EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: satirlar[0].JOBNO,
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              this.$vs.loading.close();
              if (response.status == 200) {
                if (
                  listeTezgah.substring(0, 3) === "CNC" ||
                  listeTezgah.substring(0, 3) === "VAK"
                ) {
                  this.kalanMalzemeGeriAlOto(listeTezgah);
                }

                await this.ekranTemizle2();
                await this.getJobs();
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async kalanMalzemeGeriAlOto(tezgah) {
      var kriterler = {
        TEZGAH: tezgah,
      };
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler),
        MacroKey: "Uts2MlzGeriAl",
      };

      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
    },
    async isListesindenCikar(tezgah, mps) {
      this.kriterler1 = {
        queryKey: "Uts2IsListesindenCikar",
        metin1: tezgah,
        metin2: mps,
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
    },
    async uretimGiris() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.machineCannotBeEmpty"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }
      if (
        this.requestModel.DURUM !== "OB" &&
        this.requestModel.DURUM !== "VB" &&
        this.requestModel.DURUM !== "DS"
      ) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.machineMustBeRunning"),
          color: "danger",
          position: "top-center",
          time: 4000,
        });
        return;
      }

      // Otonom Kontrol

      var otoKontrol = await this.otoKontrolMethod();

      // Eğer otonom kontrol başarısız ise (otBakimKnt == 0), işlemi durdur

      if (!otoKontrol) {
        return;
      }

      this.$vs.loading();

      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2MpsBaslaKontroller",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            if (satirlar.length > 0) {
              var satir = satirlar[0];
              if (satir.SONUC == 1) {
                this.uretimMakine = this.requestModel;
                var rows = this.dataSource.store()._array;
                this.uretimMps = rows[0];
                this.activeTabIndex = 6;
              } else if (satir.SONUC == 0) {
                this.$vs.notify({
                  title: this.$t("uts4.messages.warningTitle"),
                  text: satir.ACIKLAMA,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async otoKontrolMethod() {
      this.$vs.loading();
      var satirlar = this.dataSource.store()._array;

      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satirlar[0].EVRAKNO,
        metin3: this.requestModel.VARD,
        metin4: this.requestModel.PERSKOD,
        queryKey: "Uts2OtonomBakimKontrol",
      };

      return new Promise((resolve, reject) => {
        this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then((response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var satirlar = JSON.parse(response.data.data.dataJson);
              if (satirlar.length > 0) {
                var satir = satirlar[0];
                if (satir.otBakimKnt == 0) {
                  this.$vs.notify({
                    title: this.$t("uts4.messages.warningTitle"),
                    text: satir.mtn,
                    color: "danger",
                    position: "top-center",
                    time: 6000,
                  });
                  this.activeTabIndex = 12;
                  this.otobakimMakine = this.requestModel;
                  this.otobakimMps = satir;
                  this.otobakimBilgi = satir.degerler;
                  resolve(false); // Bakım gerekli, false döndür
                } else if (satir.otBakimKnt == 1) {
                  resolve(true); // Kontrol başarılı, true döndür
                } else {
                  resolve(true); // Varsayılan olarak devam et
                }
              } else {
                resolve(true); // Satır yoksa devam et
              }
            } else {
              resolve(true); // Başarılı response ama satır yoksa devam et
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text: error.response.data.Message,
              color: "red",
              position: "top-center",
            });
            reject(error); // Hata durumunda reject
          });
      });
    },
    async etiketBolmeMethod() {
      this.bolmeEtiket = this.requestModel;
      this.digerPopup = false;
      this.activeTabIndex = 7;
    },

    // Form 1 Üretim Şekli
    async formSearch() {
      var readProds = await this.form1Listele();

      this.form1Barcode = "";

      if (readProds != null) {
        if (readProds.length > 0) {
          // Ürün Daha önce okutulmuş mu kontrol ediyorum
          let item = this.form1List.find(
            (el) => el.SERINO === readProds[0].SERINO
          );
          if (item) {
            this.form1Color = "#F3686D"; // Kırmızı
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text: this.$t("uts4.messages.sameCodeScannedBefore"),
              color: "danger",
              position: "top-center",
            });
            return;
          }

          this.readProd = readProds[0];
          if (this.readProd.MPSNO == undefined) {
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text: this.$t("uts4.messages.mpsCannotBeEmpty"),
              color: "danger",
              position: "top-center",
            });
            return;
          }
          if (this.readProd.MPSNO.trim() == "") {
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text: this.$t("uts4.messages.mpsCannotBeEmpty"),
              color: "danger",
              position: "top-center",
            });
            return;
          }
          // Alt Malzeme Kontrolüne gerek yok...
          if (this.readProd.ALTMLZOKT == 0) {
            if (this.readProd.SONUC == 1) {
              this.form1List.push(this.readProd);
              this.form1LastRead = {
                KOD: this.readProd.KOD,
                AD: this.readProd.AD,
                SERINO: this.readProd.SERINO,
                SASENO: this.readProd.SASENO,
                MIK: this.readProd.MIK,
                CHKODU: this.readProd.CHKODU,
                CHADI: this.readProd.CHADI,
              };
              this.form1Color = "#3FCD7E"; // Yeşil
            } else if (this.readProd.SONUC == 0) {
              this.form1Color = "#F3686D"; // Kırmızı
              this.$vs.notify({
                title: this.$t("uts4.messages.warningTitle"),
                text: this.readProd.ACIKLAMA,
                color: "danger",
                position: "top-center",
              });
              return;
            }
          } // Alt Malzeme Kontrolü gerekli...
          else if (this.readProd.ALTMLZOKT == 1) {
            this.form1AltList = [];
            var altMalzeme = await this.form1AltMalzemeGetir(this.readProd.KOD);
            if (altMalzeme != null) {
              if (altMalzeme.length > 0) {
                this.form1AltList = altMalzeme;
                this.form1AltBarcode = "";

                // Burada okutulacak alanları sıfırlıyorum..
                this.form1AltToplam = 0;
                this.form1AltToplamOnay = 0;
                this.form1AltKodlar = "";
                this.form1AltModal = true;
                this.form1AltList.forEach((element) => {
                  element.DURUM = true;
                  this.form1AltToplam = this.form1AltToplam + element.MIK;
                  this.form1AltKodlar =
                    this.form1AltKodlar + element.ALTKOD + ",";
                });
              }
            }
          }
        }
      }
    },
    async form1AltSearch() {
      const parts = this.form1AltBarcode.split("_");
      const result = parts[1]; // 306672 -- 000239136_306672_1_120 10 01 001_
      let item = this.form1AltList.find(
        (el) => el.ALTKOD === result && el.DURUM === true
      );

      if (item) {
        item.DURUM = false;
        this.form1AltToplamOnay = 1 + this.form1AltToplamOnay;
        this.form1AltColor = "#3FCD7E"; // Yeşil
        this.form1AltBarcode = "";
        if (this.form1AltToplam == this.form1AltToplamOnay) {
          this.form1List.push(this.readProd);
          this.form1LastRead = {
            KOD: this.readProd.KOD,
            AD: this.readProd.AD,
            SERINO: this.readProd.SERINO,
            SASENO: this.readProd.SASENO,
            MIK: this.readProd.MIK,
            CHKODU: this.readProd.CHKODU,
            CHADI: this.readProd.CHADI,
          };
          this.form1AltModal = false;
        }
      } else {
        this.form1AltBarcode = "";
        this.form1AltColor = "#F3686D"; // Kırmızı
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.invalidCode"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
    },
    mergeDataSourceWithRequest(dataSource, reqList) {
      return reqList
        .map((req) => {
          const matched = dataSource.find(
            (item) => item.EVRAKNO.trim() === req.MPSNO.trim()
          );
          if (!matched) return null;
          return {
            ALTID: this.requestModel.ALTID,
            VRDID: this.requestModel.VRDID,
            TEZGAH: this.requestModel.TEZGAHKOD,
            VARDIYA: this.requestModel.VARD,
            MPSNO: req.MPSNO,
            JOBNO: matched.JOBNO,
            SF_MIKTAR: req.MIK,
            FIRE: 0,
            KOD: req.KOD,
            SERINO: req.SERINO,
            URFISNO: "",
            ERPUSER: this.user.erpUserName,
            OPERATORKOD: this.requestModel.PERSKOD,
            OPERATORSAYISI: this.requestModel.OPRTSAYI,
            MPSSAYI: dataSource.length,
            GROUPID: matched.GROUPID,
          };
        })
        .filter(Boolean);
    },
    async form1insertList(list, fisNo, message) {
      list.forEach((s) => (s.URFISNO = fisNo));
      var req = {
        queryKey: "Uts1Form1UrtBildirListe",
        args: [
          {
            key: "@URFISNO",
            value: fisNo,
          },
          {
            key: "@SATIRLAR",
            value: JSON.stringify(list),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", req)
        .then(async (response) => {
          if (response.status == 200) {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });
            var tezgahSatirlar = await this.getWorkRows(
              this.requestModel.TEZGAHKOD
            );
            if (tezgahSatirlar.length > 0) {
              tezgahSatirlar.forEach((or) => {
                or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            }
            this.form1Modal = false;
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("uts4.messages.successTitle"),
              text: message,
              color: "success",
              position: "top-center",
              time: 6000,
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async form1Onayla() {
      if (this.form1List.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.operationError"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var list = this.mergeDataSourceWithRequest(
        this.dataSource.store()._array,
        this.form1List
      );
      if (list.length == 0) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.listMismatch"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      const req = [];
      this.form1List.forEach((or) => {
        const reqItem = {
          KOD: or.KOD,
          SERINO: or.SERINO,
          MIKTAR: or.MIK,
          CARIKOD: or.CHKODU,
          SASENO: or.SASENO,
          MPSNO: or.MPSNO,
        };
        req.push(reqItem);
      });

      this.$vs.loading();
      // OktList json içinde bir dizi olarak istiyor
      var jsonmodel = {
        TEZGAH: this.requestModel.TEZGAHKOD,
        JSONMODEL: JSON.stringify({ Oktlist: req }),
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts1UretimYapBarkod",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            var fisNo = "";
            // Burayı uzatıcam
            await this.form1insertList(list, fisNo, response.message);
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text:
                this.$t("uts4.messages.operationError") +
                " " +
                response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text:
              this.$t("uts4.messages.operationErrorWithMsg") +
              " " +
              response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    /// Form 2 Üretim Şekli
    async form2Selected(item) {
      this.form2SelectedRow = item;
      this.form2Miktar = 0;
      this.form2Modal = false;
      this.form2SelectModal = true;
    },
    async form2Onayla() {
      if (this.form2Miktar == 0 || this.form2Miktar == null) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.invalidQuantityEntry"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      this.$vs.loading();
      var jsonmodel = {
        TEZGAH: this.requestModel.TEZGAHKOD,
        VARDIYA: this.requestModel.VARD,
        OPERATOR: this.requestModel.PERSKOD,
        MPSNO: this.form2SelectedRow.EVRAKNO,
        MIKTAR: this.form2Miktar,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "Uts1UretimYap",
      };
      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            const parts = response.data.split("_");
            // Örnek böyle geliyor.. 25023944_000240536

            var fisNo = parts[0];
            var seriNo = parts[1];
            // parts 1 Üretim Fiş No
            // Parts 2 Seri No
            // Burayı uzatıcam
            await this.form1insert(this.form2SelectedRow, fisNo, seriNo);
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text:
                this.$t("uts4.messages.operationError") +
                " " +
                response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text:
              this.$t("uts4.messages.operationErrorWithMsg") +
              " " +
              response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async form1insert(selectedRow, fisNo, seriNo) {
      var req = {
        queryKey: "Uts1Form1UrtBildirTekil",
        args: [
          {
            key: "@ALTID",
            value: selectedRow.ALTID.toString(),
          },
          {
            key: "@VRDID",
            value: this.requestModel.VRDID.toString(),
          },
          {
            key: "@URFISNO",
            value: fisNo.toString(),
          },
          {
            key: "@TEZGAH",
            value: this.requestModel.TEZGAHKOD,
          },
          {
            key: "@VARDIYA",
            value: this.requestModel.VARD,
          },
          {
            key: "@MPSNO",
            value: selectedRow.EVRAKNO,
          },
          {
            key: "@JOBNO",
            value: selectedRow.JOBNO,
          },
          {
            key: "@SF_MIKTAR",
            value: this.form2Miktar.toString(),
          },
          {
            key: "@FIRE",
            value: "0",
          },
          {
            key: "@ERPUSER",
            value: this.user.erpUserName,
          },
          {
            key: "@MPSSAYI",
            value: this.requestModel.MPSSAYI.toString(),
          },
          {
            key: "@GROUPID",
            value: selectedRow.GROUPID.toString(),
          },
          {
            key: "@KOD",
            value: selectedRow.KOD,
          },
          {
            key: "@SERINO",
            value: seriNo.toString(),
          },
          {
            key: "@OPERATORKOD",
            value: this.requestModel.PERSKOD,
          },
          {
            key: "@OPERATORSAYISI",
            value: this.requestModel.OPRTSAYI.toString(),
          },
        ],
      };

      this.$http
        .post("v1/Dynamic/GetAllWithParams", req)
        .then(async (response) => {
          if (response.status == 200) {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });
            var tezgahSatirlar = await this.getWorkRows(
              this.requestModel.TEZGAHKOD
            );
            if (tezgahSatirlar.length > 0) {
              tezgahSatirlar.forEach((or) => {
                or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                this.dataSource
                  .store()
                  .insert(or)
                  .then(() => this.dataSource.reload());
              });
            }
            this.form2SelectModal = false;
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("uts4.messages.successTitle"),
              text: message,
              color: "success",
              position: "top-center",
              time: 6000,
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    //
    async uretimFireRapor() {
      this.activeTabIndex = 1;
    },
    async backButton() {
      this.activeTabIndex = 0;
      this.kaliteMPS = null;
      this.kaliteModel = null;
      this.kaliteIkaz = false;
      this.kaliteRaporModel = null;
      this.kaliteRaporMPS = null;
      this.urunAgaciMakine = null;
      this.urunAgaciMps = null;
      this.uretimMakine = null;
      this.uretimMps = null;
      this.bolmeEtiket = null;

      this.etiketGoruntuleTezgah = null;
      this.urunBulTransferTezgah = null;
      this.urunBulTransferSatirlar = null;

      this.isEmriDetayMakine = null;
      this.isEmriDetayMps = null;

      this.otobakimMakine = null;
      this.otobakimMps = null;
      this.otobakimBilgi = null;

      this.tahsisMakine = null;

      this.barcodeCode = this.requestModel.TEZGAHKOD;
      await this.listele();
    },
    // VARDIYA BASLANGIC
    async vardiyaBaslatBitir() {
      if (this.requestModel.TEZGAHKOD == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.machineInfoCannotBeEmpty"),
          color: "danger",
          position: "top-center",
        });
        return;
      }
      var durum = await this.selectStatu(this.requestModel.TEZGAHKOD);
      if (durum == null) {
        this.$vs.notify({
          title: this.$t("uts4.messages.errorTitle"),
          text: this.$t("uts4.messages.workOrderInfoNotFound"),
          color: "danger",
          position: "top-center",
          time: 3000,
        });
        return;
      } else {
        if (durum.length == 0) {
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: this.$t("uts4.messages.workOrderInfoNotFound"),
            color: "danger",
            position: "top-center",
            time: 3000,
          });
          return;
        }
      }

      if (this.requestModel.PERSKOD == "") {
        var personel = await this.personelAuto();
        if (personel != null) {
          this.requestModel.PERSKOD = personel.PERSKOD;
          this.requestModel.PERSAD = personel.PERSAD;
        } else {
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: this.$t("uts4.messages.personnelInfoCannotBeEmpty"),
            color: "danger",
            position: "top-center",
          });
          return;
        }
      }

      if (this.requestModel.VARD == "") {
        var vardiya = await this.vardiyaAuto();
        if (vardiya != null) {
          this.requestModel.VARD = vardiya.VARDIYA;
        } else {
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: this.$t("uts4.messages.shiftInfoCannotBeEmpty"),
            color: "danger",
            position: "top-center",
          });
          return;
        }
      }
      this.requestModel.OPRTSAYI = 1;

      this.vardiyaSatir = null;

      var satirlar = this.dataSource.store()._array;
      if (satirlar.length > 0) {
        this.vardiyaSatir = satirlar[0];
        if (this.requestModel.DURUM != "VS") {
          this.vardiyaBitir();
        } else if (this.requestModel.DURUM == "VS") {
          this.vardiyaBasla();
        }
      }
    },
    async vardiyaBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("uts4.tabs.productionNotification"),
        text: this.$t("uts4.dialogs.finishShiftConfirm"),
        acceptText: this.$t("uts4.dialogs.finish"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async vardiyaBasla() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("uts4.tabs.productionNotification"),
        text: this.$t("uts4.dialogs.startShiftConfirm"),
        acceptText: this.$t("uts4.dialogs.start"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          var req = {
            queryKey: "Uts1VardiyaBasla",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.vardiyaSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.vardiyaSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@ALTID",
                value: this.requestModel.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.requestModel.SAYAC
                  ? this.requestModel.SAYAC.toString()
                  : "0",
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then(async (response) => {
              if (response.status == 200) {
                var tezgahAktifJob = await this.getRunWork(
                  this.requestModel.TEZGAHKOD
                );
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );

                await this.ekranTemizle();

                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });

                this.requestModel = {
                  TEZGAHKOD: "",
                  TEZGAHAD: "",
                  PERSKOD: "",
                  PERSAD: "",
                  VARD: "",
                  VARDAD: "",
                  OPRTSAYI: 0,
                  MPSSAYI: 0,
                  DURUM: "",
                  STATU: "",
                  ALTID: 0,
                  VRDID: 0,
                };

                if (tezgahAktifJob.length > 0) {
                  this.requestModel = {
                    SAYAC: tezgahAktifJob[0].GROUPID,
                    TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                    TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                    PERSKOD: tezgahAktifJob[0].OPERATOR,
                    PERSAD: tezgahAktifJob[0].OPRTAD,
                    VARD: tezgahAktifJob[0].VARDIYA,
                    VARDAD: "",
                    OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                    MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                    DURUM: tezgahAktifJob[0].SONRT,
                    STATU: "",
                    ALTID: tezgahAktifJob[0].ALTID,
                    VRDID: tezgahAktifJob[0].VRDID,
                  };
                  if (tezgahSatirlar.length > 0) {
                    tezgahSatirlar.forEach((or) => {
                      or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                      this.dataSource
                        .store()
                        .insert(or)
                        .then(() => this.dataSource.reload());
                    });
                  }
                  this.getForStatus(this.requestModel.DURUM);
                  this.$vs.loading.close();
                  var tur = 1;
                  this.getHataGetir(tur);
                }
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    // VARDİYA BITIS
    // DURUS BASLANGIC
    async sendDurus(item) {
      if (item.ACIKLAMA == "VAR" && this.durusAciklama == "") {
        this.$vs.notify({
          title: this.$t("uts4.messages.warningTitle"),
          text: this.$t("uts4.messages.pleaseEnterDescription"),
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("uts4.buttons.startDowntime"),
        text: this.$t("uts4.dialogs.startDowntimeConfirm"),
        acceptText: this.$t("uts4.dialogs.start"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBaslat",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURMASEBEBI",
                value: item.KOD,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@DURUSACIKLAMA",
                value: this.durusAciklama,
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DB";
                this.requestModel.DURUM = "DB";
                this.durusPop = false;
                this.dataSource.reload();
                this.$vs.loading.close();
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    async sendDurusBitir() {
      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: this.$t("uts4.buttons.finishDowntime"),
        text: this.$t("uts4.dialogs.finishDowntimeConfirm"),
        acceptText: this.$t("uts4.dialogs.finish"),
        cancelText: this.$t("uts4.dialogs.cancelLabel"),
        accept: async () => {
          var req = {
            queryKey: "Uts1DurusBitir",
            args: [
              {
                key: "@VARDIYAKOD",
                value: this.requestModel.VARD,
              },
              {
                key: "@MPSNO",
                value: this.durusSatir.EVRAKNO,
              },
              {
                key: "@JOBNO",
                value: this.durusSatir.JOBNO,
              },
              {
                key: "@TEZGAH",
                value: this.requestModel.TEZGAHKOD,
              },
              {
                key: "@OPERASYON",
                value: "",
              },
              {
                key: "@DURUSID",
                value: this.durusSatir.DURUSID.toString(),
              },
              {
                key: "@DURMASEBEBI",
                value: this.durusSatir.DURMA_SEBEBI,
              },
              {
                key: "@ALTID",
                value: this.durusSatir.ALTID.toString(),
              },
              {
                key: "@GROUPID",
                value: this.durusSatir.GROUPID.toString(),
              },
              {
                key: "@VRDID",
                value: this.requestModel.VRDID.toString(),
              },
              {
                key: "@ERPUSER",
                value: this.user.erpUserName,
              },
              {
                key: "@OPERATORSAYISI",
                value: this.requestModel.OPRTSAYI.toString(),
              },
              {
                key: "@MPSSAYI",
                value: this.requestModel.MPSSAYI.toString(),
              },
              {
                key: "@OPERATORKOD",
                value: this.requestModel.PERSKOD,
              },
            ],
          };

          this.$http
            .post("v1/Dynamic/GetAllWithParams", req)
            .then((response) => {
              if (response.status == 200) {
                var satir = JSON.parse(response.data.data.dataJson);
                this.durusSatir.DURUSID = satir[0].DURUSID;
                this.durusSatir.SONDURUSRT = "DS";
                this.requestModel.DURUM = "DS";
                this.dataSource.reload();
                this.$vs.loading.close();
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("uts4.messages.errorTitle"),
                text: error.response.data,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
    // buraya gelip başlangıç mı bitiş mi onu ayırıyorum..
    async rowChangeStatu(item, statu) {
      this.durusSatir = item;
      this.kriterler1 = {
        metin1: item.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts1DurumOnKontrol",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            // Burada kontrol ettim ve daha hiç kayıt yok yani durum hiç değişmemiş.
            if (satirlar.length == 0) {
              if (statu == "DURUSBASLA") {
                this.durusAciklama = "";
                this.durusPop = true;
              } else if (statu == "DURUSSONLANDIR") {
                this.sendDurusBitir();
              }
            } else {
              var durumID = satirlar[0].SON_DURUM_ID;
              //console.log(item);
              //console.log(durumID);
              if (durumID == item.DURUSID) {
                if (statu == "DURUSBASLA") {
                  this.durusAciklama = "";
                  this.durusPop = true;
                } else if (statu == "DURUSSONLANDIR") {
                  this.sendDurusBitir();
                }
              } else {
                this.$vs.notify({
                  title: this.$t("uts4.messages.warningTitle"),
                  text: this.$t("uts4.messages.workOrderRowsUpdating"),
                  color: "warning",
                  position: "top-center",
                });
                this.dataSource = new DataSource({
                  store: new ArrayStore({
                    data: null,
                    key: "ID",
                  }),
                });
                var tezgahSatirlar = await this.getWorkRows(
                  this.requestModel.TEZGAHKOD
                );
                if (tezgahSatirlar.length > 0) {
                  tezgahSatirlar.forEach((or) => {
                    or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => this.dataSource.reload());
                  });
                }
                return;
              }
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    // DURUS BITIS
    // Sorgulama istekleri Altta
    // FORM 1 Listele

    async form1AltMalzemeGetir(kod) {
      this.kriterler1 = {
        metin1: kod,
        queryKey: "Uts1AltMlzOkutmaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    // Barkod Listeleme ve alt kısımdakiler sorgu istekleri
    async listele() {
      try {
        if (this.barcodeCode == null || this.barcodeCode == "") {
          return;
        }
        this.$vs.loading();
        if (this.barcodeCode) {
          this.barcodeCode = this.barcodeCode.toUpperCase();
        }

        var tezgahBilgileri = await this.selectTezgah(this.barcodeCode);
        var tezgahDurumu = await this.selectStatu(this.barcodeCode);

        if (tezgahBilgileri.length > 0) {
          if (tezgahDurumu.length > 0) {
            var tezgahAktifJob = await this.getRunWork(this.barcodeCode);
            var tezgahSatirlar = await this.getWorkRows(this.barcodeCode);

            await this.ekranTemizle();
            await this.getJobs();
            if (tezgahAktifJob.length > 0) {
              this.requestModel = {
                SAYAC: tezgahAktifJob[0].GROUPID,
                TEZGAHKOD: tezgahAktifJob[0].TEZGAH,
                TEZGAHAD: tezgahAktifJob[0].TEZGAHAD,
                PERSKOD: tezgahAktifJob[0].OPERATOR,
                PERSAD: tezgahAktifJob[0].OPRTAD,
                VARD: tezgahAktifJob[0].VARDIYA,
                VARDAD: "",
                OPRTSAYI: tezgahAktifJob[0].OPRTSAYI,
                MPSSAYI: tezgahAktifJob[0].MPSSAYI,
                DURUM: tezgahAktifJob[0].SONRT,
                STATU: tezgahAktifJob[0].STATU,
                ALTID: tezgahAktifJob[0].ALTID,
                VRDID: tezgahAktifJob[0].VRDID,
              };

              if (tezgahSatirlar.length > 0) {
                tezgahSatirlar.forEach((or) => {
                  or.BAKIYE = or.TOPLAM - or.TOPURT + or.TOPFIRE;
                  this.dataSource
                    .store()
                    .insert(or)
                    .then(() => this.dataSource.reload());
                });
              }
              this.getForStatus(this.requestModel.DURUM);
              // Eğer Durum "VS" Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..
              if (this.requestModel.DURUM == "VS") {
                this.requestModel.VARDIYA = "";
                this.requestModel.VARD = "";
                this.requestModel.PERSKOD = "";
                this.requestModel.PERSAD = "";
                this.requestModel.VRDID = 0;
              }
            }
          } else {
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: null,
                key: "ID",
              }),
            });

            this.requestModel = {
              TEZGAHKOD: "",
              TEZGAHAD: "",
              PERSKOD: "",
              PERSAD: "",
              VARD: "",
              VARDAD: "",
              OPRTSAYI: 0,
              MPSSAYI: 0,
              DURUM: "",
              STATU: "",
              ALTID: 0,
              VRDID: 0,
            };
            this.requestModel.TEZGAHKOD = tezgahBilgileri[0].KOD;
            this.requestModel.TEZGAHAD = tezgahBilgileri[0].AD;
          }
          await this.getJobs();
        }

        // Burada bir üretim oluştururken satır ekleme mevcut aksi halde satır eklemeye durum herhangi bir şekilde dolu ise izin vermem
        var mpsBilgileri = await this.selectMPS(this.barcodeCode);
        if (mpsBilgileri.length > 0) {
          if (this.requestModel.DURUM == "") {
            if (this.requestModel.TEZGAHKOD != "") {
              if (mpsBilgileri[0].ACIK_KAPALI == "K") {
                this.$vs.notify({
                  title: this.$t("uts4.messages.errorTitle"),
                  text: this.$t("uts4.messages.cannotScanClosedWorkOrder"),
                  color: "danger",
                  position: "top-center",
                });
              } else {
                var satirlar = this.dataSource.store()._array;

                if (satirlar.length > 0) {
                  this.$vs.notify({
                    title: this.$t("uts4.messages.warningTitle"),
                    text: this.$t("uts4.messages.cannotRunMultipleWorkOrders"),
                    color: "danger",
                    position: "top-center",
                  });
                  this.barcodeCode = "";
                  this.$vs.loading.close();
                  return;
                } else {
                  await this.operasyonKontrol(
                    this.barcodeCode,
                    this.requestModel.TEZGAHKOD
                  );
                }
              }
            } else {
              this.$vs.notify({
                title: this.$t("uts4.messages.warningTitle"),
                text: this.$t("uts4.messages.scanMachineFirst"),
                color: "danger",
                position: "top-center",
              });
            }
          } else {
            this.$vs.notify({
              title: this.$t("uts4.messages.errorTitle"),
              text: this.$t("uts4.messages.cannotAddWorkOrderLater"),
              color: "danger",
              position: "top-center",
            });
          }
        }

        var vardiyaBilgileri = await this.selectVardiya(this.barcodeCode);
        if (vardiyaBilgileri.length > 0) {
          this.requestModel.VARD = vardiyaBilgileri[0].KOD;
          this.requestModel.VARDAD = vardiyaBilgileri[0].AD;
        }

        var personelBilgileri = await this.selectPersonel(this.barcodeCode);
        if (personelBilgileri.length > 0) {
          this.requestModel.PERSKOD = personelBilgileri[0].KOD;
          this.requestModel.PERSAD = personelBilgileri[0].AD;
        }
        var tur = 2;
        this.barcodeCode = "";
        await this.getHataGetir(tur);
        await this.altMalzemeGetir();
        await this.vardiyaUrtListGetir();
        await this.aciklamaGetir();
        await this.resimleriGetir();
        await this.kaliplariGetir();

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.log(error);
      }
    },
    async aciklamaGetir() {
      this.notes = "";
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2MpsAciklamaGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.notes = satirlar[0].ack;
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async resimleriGetir() {
      this.images = [];
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        queryKey: "Uts2ResimGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          let resimObj = satirlar[0];

          // RESIM1–RESIM4 arasındaki geçerli yolları al
          this.images = Object.values(resimObj)
            .filter((url) => url && url.trim() !== "")
            .map((url) => {
              // UNC yolunu HTTP URL'e dönüştür (örnek: \\SERVER\ -> http://SERVER/)
              return url.trim().replace(/^\\\\/, "").replace(/\\/g, "/");
              // return ("http://" + url.trim().replace(/^\\\\/, "").replace(/\\/g, "/")); eski versiyon..
            });
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async kaliplariGetir() {
      this.kalipBilgisi = "";
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
      } else {
        return;
      }
      this.kriterler1 = {
        metin1: satir.EVRAKNO,
        metin2: this.requestModel.TEZGAHKOD,
        queryKey: "Uts2KalipGetir",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          this.kalipAdres = satirlar[0].kalipAdres;
          this.kalipAd = satirlar[0].kalipAd;
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },

    async getWorkRows(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts2CalisanMpslerGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async getRunWork(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts2CalisanIsiGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectStatu(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahCalismaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async vardiyaUrtListGetir() {
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
        this.vardiyaSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      } else {
        this.vardiyaSource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      }
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satir.EVRAKNO,
        queryKey: "Uts2VardiyaUretimList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);

          satirlar.forEach((or) => {
            this.vardiyaSource
              .store()
              .insert(or)
              .then(() => this.vardiyaSource.reload());
          });
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async altMalzemeGetir() {
      var satir = this.dataSource.store()._array;
      if (satir.length > 0) {
        satir = satir[0];
        this.detaySource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      } else {
        this.detaySource = new DataSource({
          store: new ArrayStore({
            data: null,
          }),
        });
      }
      this.kriterler1 = {
        metin1: this.requestModel.TEZGAHKOD,
        metin2: satir.EVRAKNO,
        queryKey: "Uts2AltMlzList",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.detaySource
              .store()
              .insert(or)
              .then(() => this.detaySource.reload());
          });
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async selectPersonel(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1PersonelKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectVardiya(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1VardiyaKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectTezgah(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1TezgahKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async selectMPS(barcodeCode) {
      this.kriterler1 = {
        metin1: barcodeCode,
        queryKey: "Uts1MpsKontrol",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async operasyonKontrol(barcodeCode, tezgah) {
      this.kriterler1 = {
        metin1: barcodeCode,
        metin2: tezgah,
        queryKey: "Uts2GetMpstTable",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar[0].BAKIYE =
            satirlar[0].TOPLAM - satirlar[0].TOPURT + satirlar[0].TOPFIRE;

          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
            }),
          });
          this.dataSource.reload();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("uts4.messages.errorTitle"),
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async duruslariGetir() {
      this.kriterler1 = {
        queryKey: "Uts1DurusListesi",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.durusTipleri = JSON.parse(response.data.data.dataJson);
    },
    async formSec(mpsNos) {
      // Uts1UrtFormSec
      this.kriterler1 = {
        metin1: mpsNos,
        queryKey: "Uts1UrtFormSec",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    async form1Listele() {
      this.kriterler1 = {
        metin1: this.form1Barcode,
        metin2: this.mpsNos,
        queryKey: "Uts1BarkodCozumle",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var sorguSonucu = JSON.parse(response.data.data.dataJson);

      return sorguSonucu;
    },
    //
    async ekranTemizle() {
      this.jobSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.barcodeCode = "";
      this.requestModel = {
        SAYAC: "",
        TEZGAHKOD: "",
        TEZGAHAD: "",
        PERSKOD: "",
        PERSAD: "",
        VARD: "",
        VARDAD: "",
        OPRTSAYI: 0,
        MPSSAYI: 0,
        DURUM: "",
        STATU: "",
        ALTID: 0,
        VRDID: 0,
      };
      this.durusAciklama = "";
      this.durusSatir = null;
      this.vardiyaSatir = null;
    },
    async ekranTemizle2() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.detaySource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });

      this.barcodeCode = "";

      this.requestModel.SAYAC = "";
      this.requestModel.PERSKOD = "";
      this.requestModel.PERSAD = "";
      this.requestModel.VARD = "";
      this.requestModel.VARDAD = "";
      this.requestModel.OPRTSAYI = 0;
      this.requestModel.MPSSAYI = 0;
      this.requestModel.DURUM = "";
      this.requestModel.STATU = "";
      this.requestModel.ALTID = 0;
      this.requestModel.VRDID = 0;

      this.durusAciklama = "";
      this.durusSatir = null;
      this.vardiyaSatir = null;
    },
    async sayac() {
      var response = await this.$http.get(
        "Sayac/Generate?count=1&name=UTSSAYAC"
      );
      return response.data[0];
    },
    async closeModal() {
      this.form1Modal = false;
      this.form2Modal = false;
      this.form1AltModal = false;
      this.form2SelectModal = false;
    },
    async closeAltModal() {
      this.form1AltModal = false;
    },

    // Dinamik CSS için methodlar

    getBorderColor(durum) {
      switch (durum) {
        case "OB":
          return "#3FCD7E";
        case "DS":
          return "#3FCD7E";
        case "DB":
          return "#db4747";
        case "VS":
          return "#9A32CD";
        case "VB":
          return "#3FCD7E";
        default:
          return "#fff";
      }
    },
    getForStatus(status) {
      switch (status) {
        case "OB":
          return (this.requestModel.STATU = this.$t("uts4.statuses.working"));
        case "VB":
          return (this.requestModel.STATU = this.$t("uts4.statuses.working"));
        case "VS":
          return (this.requestModel.STATU = this.$t(
            "uts4.statuses.shiftFinished"
          )); // mor çerçeve Operator ve Vardiya alanı boş olacak...! Adam vardiyayı okutup tekrar vardiya başlatacak..

        default:
          return (this.requestModel.STATU = ""); // Diğer durumlar için sınıf eklenmez
      }
    },
    onRowPrepared(e) {
      if (e.rowType === "data") {
        // Örnek: status alanına göre renk belirleme
        if (e.data.SONDURUSRT === "") {
          e.rowElement.style.backgroundColor = "#d4edda"; //d4edda
        } else if (e.data.SONDURUSRT === "DS") {
          e.rowElement.style.backgroundColor = "#69D99B"; // Kırmızı
        } else if (e.data.SONDURUSRT === "DB") {
          e.rowElement.style.backgroundColor = "#f8d7da";
        }
      }

      if (this.requestModel.DURUM == "VS") {
        e.rowElement.style.backgroundColor = "#FFFFE1";
      }
    },
  },
};
</script>

<style scoped>
.disabled-tab {
  pointer-events: none !important;

  cursor: not-allowed;
}
::v-deep .nav-tabs {
  display: none;
}
</style>
