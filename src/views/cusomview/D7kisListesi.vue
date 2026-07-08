<template>
  <div class="min-h-max isListesi">
    <TransitionGroup name="list">
      <!-- İş Listesi -->
      <!-- <div v-if="component == 'main'" :key="'main'"> -->
      <div v-if="routePath == 'workList'" :key="'main'">
        <div ref="gridWrapper" class="w-full mb-0" v-if="listPermissionsReady">
        <DxDataGrid
          :key="'work-list-grid-' + (isAdmin ? 'admin' : 'user')"
          :data-source="gridDataSource"
          :show-borders="true"
          :remote-operations="false"
          ref="workListDataGrid"
          key-expr="EVRAKNO"
          :height="gridHeight"
          :focused-row-enabled="true"
          :focused-row-key="highlightedWorkEvrakNo"
          :auto-navigate-to-focused-row="false"
          :word-wrap-enabled="true"
          :column-min-width="50"
          :allow-column-reordering="true"
          :column-auto-width="true"
          :allow-column-resizing="true"
          @selection-changed="onSelectionChanged"
          @context-menu-preparing="onWorkListContextMenu"
          @toolbar-preparing="onWorkListToolbarPreparing"
        >
          <DxSelection
            v-if="isAdmin"
            mode="multiple"
            :allowSelectAll="true"
            :width="40"
          />
            <DxColumnChooser :enabled="true" />
            <DxLoadPanel :enabled="true" />
            <DxPaging :page-size="50" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="grid"
              :allow-deleting="false"
              :use-icons="false"
            />
            <DxColumnFixing :enabled="true" />
            <DxFilterPanel :visible="true" />
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <template #workListToolbarActions>
              <div class="work-list-toolbar-actions" @click.stop>
                <button
                  type="button"
                  class="work-list-toolbar-dx-btn work-list-toolbar-dx-btn--proje"
                  @click="goToProjectAdd()"
                >
                  <i class="dx-icon dx-icon-add"></i>
                  <span>Proje / Aşama Ekle</span>
                </button>
                <button
                  type="button"
                  class="work-list-toolbar-dx-btn work-list-toolbar-dx-btn--danger"
                  :disabled="!canAddWork"
                  @click="goToAddWork()"
                >
                  <i class="dx-icon dx-icon-add"></i>
                  <span>{{
                    canAddWork ? "Çalışma Ekle" : "Çalışma Ekleme Pasif"
                  }}</span>
                </button>
              </div>
            </template>
            <template #workListToolbarCanAddWork>
              <div class="work-list-toolbar-can-add-work" @click.stop>
                <span class="work-list-toolbar-can-add-work__label"
                  >Çalışma Girişi Aç / Kapa</span
                >
                <vs-switch v-model="canAddWork">
                  <span slot="on">Açık</span>
                  <span slot="off">Kapalı</span>
                </vs-switch>
              </div>
            </template>
            <template #workListToolbarRadios>
              <div class="work-list-toolbar-radios" @click.stop>
                <vs-radio color="dark" v-model="listType" vs-value="A"
                  >Açık</vs-radio
                >
                <vs-radio color="dark" v-model="listType" vs-value="K"
                  >Kapalı</vs-radio
                >
                <vs-radio color="dark" v-model="listType" vs-value=""
                  >Tümü</vs-radio
                >
              </div>
            </template>
            <DxColumn data-field="EVRAKNO" caption="Evrak No" />
            <DxColumn data-field="CH_ADI" caption="Müşteri Adı" />
            <DxColumn
              data-field="SISTEM"
              caption="D7K Sistemi"
              data-type="string"
              :calculate-cell-value="getSystemDisplayValue"
            />
            <DxColumn data-field="PROJE_ADI" caption="Proje" />
            <DxColumn data-field="ASAMA_TANIMI" caption="Aşama" />
            <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
            <DxColumn
              data-field="OLUSTURAN"
              caption="Oluşturan"
              :calculate-cell-value="getOlusturanGridDisplayValue"
            />
            <DxColumn
              data-field="BASTARIH"
              caption="Tarih"
              data-type="date"
              sort-order="desc"
              format="dd.MM.yyyy"
            />
            <DxColumn
              data-field="ISTYPE"
              caption="Hizmet Kategorisi"
              data-type="string"
            />
            <DxColumn
              data-field="PERSONEL_SAAT"
              caption="Çalışma Saati"
              data-type="number"
            />

            <DxColumn
              data-field="REVIZE_SAAT"
              caption="Revize Saat"
              data-type="number"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="SumWorkTime"
              caption="Toplam Çalışma Saati"
              data-type="number"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="MASRAF_SAAT"
              caption="Masraf Saat"
              data-type="number"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="MASRAF_TUTAR"
              caption="Masraf Tutarı"
              data-type="number"
              alignment="right"
              cell-template="masrafTutarCell"
            />
            <template #masrafTutarCell="{ data }">
              <span class="masraf-tutar-cell">{{
                formatPriceEditDisplay(data.data.MASRAF_TUTAR)
              }}</span>
            </template>
            <DxColumn
              data-field="MASRAF_ACIKLAMA"
              caption="Masraf Açıklama"
              data-type="string"
            />
            <DxColumn
              data-field="CalcWorkTime"
              caption="Hesaplanan Saat"
              data-type="number"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="UCRET"
              caption="Toplam Ücret"
              data-type="number"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="YANSITILACAKMI"
              caption="Onay Durumu"
              data-type="string"
            />
            <DxColumn
              data-field="ODEMESI_YAPILDIMI"
              caption="Ödeme"
              v-if="isAdmin"
            />
            <DxColumn
              data-field="CALISMA_TIPI"
              caption="Çalışma Tipi"
              data-type="string"
              :calculate-cell-value="getCalismaTipiDisplayValue"
            />
            <DxColumn
              data-field="STATU"
              width="200px"
              cell-template="statu"
              caption="Statü"
              v-if="isAdmin"
              :calculate-cell-value="getStatuDisplayValue"
            />
            <template #statu="{ data }">
              <div>
                <span
                  v-if="data.data.STATU.trim() == 'Yansıtılmayacak'"
                  class="flex items-center px-2 py-1 rounded"
                >
                  <div
                    class="h-3 w-3 rounded-full mr-2"
                    style="background-color: #955301"
                  ></div>
                  {{ data.data.STATU }}
                </span>
                <span
                  v-if="data.data.STATU.trim() == 'Yansıtılacak'"
                  class="flex items-center px-2 py-1 rounded"
                >
                  <div
                    class="h-3 w-3 rounded-full mr-2"
                    style="background-color: #317a1e"
                  ></div>
                  {{ data.data.STATU }}
                </span>
                <span
                  v-if="data.data.STATU.trim() == 'Proje Kapsamında'"
                  class="flex items-center px-2 py-1 rounded"
                >
                  <div
                    class="h-3 w-3 rounded-full mr-2"
                    style="background-color: #157997"
                  ></div>
                  {{ data.data.STATU }}
                </span>
                <span
                  v-if="data.data.STATU.trim() == 'İptal'"
                  class="flex items-center px-2 py-1 rounded"
                >
                  <div
                    class="h-3 w-3 rounded-full mr-2"
                    style="background-color: red"
                  ></div>
                  {{ data.data.STATU }}
                </span>
              </div>
            </template>
            <DxColumn
              data-field="YANSITILDIMI"
              caption="Fatura"
              width="50px"
              :fixed="true"
              fixedPosition="right"
              cell-template="fatura"
              :calculate-cell-value="getFaturaDisplayValue"
              v-if="isAdmin"
            />
            <template #fatura="{ data }">
              <div>
                <feather-icon
                  icon="FileTextIcon"
                  svgClasses="h-5 w-5"
                  :style="{
                    color: data.data.YANSITILDIMI === 1 ? 'green' : 'red',
                  }"
                />
              </div>
            </template>
            <!-- Summary Ekleme -->
            <DxSummary>
              <DxTotalItem
                column="PERSONEL_SAAT"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
              />
              <DxTotalItem
                column="REVIZE_SAAT"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
                v-if="isAdmin"
              />
              <DxTotalItem
                column="MASRAF_SAAT"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
                v-if="isAdmin"
              />
              <DxTotalItem
                column="MASRAF_TUTAR"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
                v-if="isAdmin"
              />
              <DxTotalItem
                column="SumWorkTime"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
                v-if="isAdmin"
              />
              <DxTotalItem
                column="CalcWorkTime"
                summary-type="sum"
                value-format="#,##0.##"
                display-format="{0}"
                v-if="isAdmin"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
        <div
            class="flex adminWidget"
            v-if="isAdmin && selectedRowsData.length > 0"
            style="
              position: fixed;
              bottom: 100px;
              right: 30px;
              z-index: 1000;
              cursor: pointer;
            "
          >
            <div class="flex adminWdgButton">
              <vs-button
                radius
                color="danger"
                type="gradient"
                icon-pack="feather"
                style="width: 75px; height: 75px; z-index: 2"
              >
                İşlemler
              </vs-button>
            </div>
            <div class="flex adminWdgButton">
              <div class="fatura">
                <vs-button
                  class="wdgBtn fats"
                  radius
                  color="dark"
                  type="gradient"
                  icon-pack="feather"
                  style="width: 75px; height: 75px"
                >
                  Fatura
                </vs-button>
                <div class="fatura2">
                  <vs-button
                    class="wdgBtn"
                    radius
                    color="dark"
                    type="gradient"
                    icon-pack="feather"
                    style="width: 75px; height: 75px"
                    @click="openMail"
                  >
                    Mail Gönder
                  </vs-button>
                  <!-- <vs-button class="wdgBtn" radius color="dark" type="gradient" icon-pack="feather"
                    style="width: 75px;height: 75px;" @click="adminProccess('Fatura')"> -->
                  <vs-button
                    class="wdgBtn"
                    radius
                    color="dark"
                    type="gradient"
                    icon-pack="feather"
                    style="width: 75px; height: 75px"
                    @click="openFatura"
                  >
                    Faturalandır
                  </vs-button>
                </div>
              </div>
            </div>
            <div class="flex adminWdgButton">
              <div class="statu">
                <vs-button
                  class="wdgBtn"
                  radius
                  color="primary"
                  type="gradient"
                  icon-pack="feather"
                  style="width: 75px; height: 75px; z-index: 1"
                  @click="adminProccess('Onay')"
                >
                  Statü
                </vs-button>
                <div class="statu3">
                  <vs-button
                    class="statusOptions"
                    radius
                    icon-pack="feather"
                    style="width: 75px; height: 75px"
                    @click="adminStatuUpload(statu)"
                    v-for="(statu, index) in adminStatuList"
                    :key="index"
                  >
                    {{ statu.KOD }}
                  </vs-button>
                </div>
              </div>
            </div>
            <div class="flex adminWdgButton">
              <vs-button
                class="wdgBtn"
                radius
                :color="'#FA9E00'"
                :gradient-color-secondary="'#D44E4E'"
                type="gradient"
                icon-pack="feather"
                style="width: 75px; height: 75px"
                @click="adminProccess('Ödeme')"
              >
                Ödemesi Yapıldı
              </vs-button>
            </div>
          </div>
      </div>
      <!-- İş Listesi -->

      <!-- İş Ekleme -->
      <div
        v-if="routePath == 'addWork'"
        :key="'ekle'"
        id="d7k-is-listesi-page"
        class="vs-con-loading__container div-with-loading"
      >
        <div class="flex w-full justify-start mb-4">
          <vs-button
            icon-pack="feather"
            icon="icon-arrow-left-circle"
            @click="routeList.pop()"
            :color="colorx"
            :gradient-color-secondary="colorx2"
            type="gradient"
            >{{ routeList[routeList.length - 2].name }}</vs-button
          >
        </div>
        <div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <span
                class="kriter-label"
                :class="{ 'kriter-label-error': isKaydetKriterLabelError('customer') }"
                >Müşteri Seç</span
              >
              <div v-if="selected.customer">
                <div
                  class="font-bold p-3 text-primary flex justify-between items-center"
                  style="
                    border-radius: 5px;
                    border: solid 1px rgba(var(--vs-primary), 1);
                  "
                >
                  {{ selected.customer.AD }}
                  <feather-icon
                    icon="XIcon"
                    svgClasses="h-5 w-5"
                    class="cursor-pointer"
                    @click="selected.customer = null"
                  />
                </div>
              </div>
              <vs-select
                v-else
                autocomplete
                class="w-full"
                @input-change="search"
                v-model="selected.customer"
                :noData="'Ara..'"
              >
                <vs-select-item
                  :key="index"
                  :value="item"
                  :text="item.AD"
                  v-for="(item, index) in customerOption"
                />
              </vs-select>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div v-if="selected.system">
                <label
                  for=""
                  class="vs-select--label input-select-label-primary--active"
                  >D7K Sistemi</label
                >
                <div
                  class="font-bold p-3 text-primary flex justify-between items-center"
                  style="
                    border-radius: 5px;
                    border: solid 1px rgba(var(--vs-primary), 1);
                  "
                >
                  {{ selected.system.AD }}
                  <feather-icon
                    icon="XIcon"
                    svgClasses="h-5 w-5"
                    class="cursor-pointer"
                    @click="selected.system = null"
                  />
                </div>
              </div>
              <vs-select
                v-else
                autocomplete
                class="w-full"
                label="D7K Sistemi"
                v-model="selected.system"
                :noData="'Ara..'"
              >
                <vs-select-item
                  :key="index"
                  :value="item"
                  :text="item.AD"
                  v-for="(item, index) in systemList"
                />
              </vs-select>
            </div>
          </div>
          <div class="vx-row">
            <div
              class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-start"
            >
              <div class="flex flex-row gap-x-6 mt-2 mb-2">
                <vs-radio v-model="selected.isHelp" vs-value="Proje"
                  >Proje Çalışması</vs-radio
                >
                <vs-radio v-model="selected.isHelp" vs-value="Destek"
                  >Destek Hizmeti</vs-radio
                >
                <vs-radio v-model="selected.isHelp" vs-value="Geliştirme Talebi"
                  >Geliştirme Talebi</vs-radio
                >
                <vs-radio v-model="selected.isHelp" vs-value="Masraf"
                  >Masraf</vs-radio
                >
              </div>
              <div v-if="selected.isHelp == 'Proje'">
                <div v-if="selected.project">
                  <label
                    for=""
                    class="vs-select--label input-select-label-primary--active"
                    >Proje</label
                  >
                  <div
                    class="font-bold p-3 text-primary flex justify-between items-center"
                    style="
                      border-radius: 5px;
                      border: solid 1px rgba(var(--vs-primary), 1);
                    "
                  >
                    {{ selected.project.PROJE_ADI_ASAMA_TANIMI }}
                    <feather-icon
                      icon="XIcon"
                      svgClasses="h-5 w-5"
                      class="cursor-pointer"
                      @click="selected.project = null"
                    />
                  </div>
                </div>
                <vs-select
                  @input-change="searchProject"
                  v-else
                  autocomplete
                  class="w-full"
                  label="Proje"
                  v-model="selected.project"
                  :noData="'Ara..'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="
                      '<b>' + item.PROJE_ADI + '</b> / ' + item.ASAMA_TANIMI
                    "
                    v-for="(item, index) in projectList"
                  />
                </vs-select>
                <vs-select
                  autocomplete
                  class="w-full mt-4"
                  label="Aşama Durumu"
                  v-model="selected.asama_durum"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in statuList"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-2 flex flex-col justify-end">
              <div class="mb-2" v-if="isAdmin">
                <vs-select
                  autocomplete
                  class="w-full"
                  label="Personel"
                  v-model="selected.user"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in erpUserList"
                  />
                </vs-select>
              </div>
              <div class="w-full flex">
                <div
                  class="w-1/3 mx-1 justify-center align-center flex flex-col offline-time-card"
                  style="border: 1px solid #8080808c"
                  @click="openOfflineDetail"
                  title="Gün içi aktif / pasif zaman detayını göster"
                >
                  <div class="flex p-3 gap-x-2 justify-center align-center">
                    <span class="material-icons offline">schedule</span>
                    <span>Çevrimdışı Zaman</span>
                  </div>
                  <span
                    style="
                      font-size: 19px;
                      font-weight: bold;
                      text-align: center;
                    "
                    >{{ formatTime(totalOfflineTime) }}</span
                  >
                </div>
                <div
                  class="w-1/3 mx-1 justify-center align-center flex flex-col work-detail-card"
                  style="border: 1px solid #8080808c"
                  @click="openWorkDetail"
                  title="İlgili günün çalışma detayını göster"
                >
                  <div class="flex p-3 gap-x-2 justify-center align-center">
                    <span style="color: green" class="material-icons total"
                      >adjust</span
                    >
                    <span>Çalışma Girilen Saat</span>
                  </div>
                  <span
                    style="
                      font-size: 19px;
                      font-weight: bold;
                      text-align: center;
                    "
                    >{{ calisilanSaat }}s</span
                  >
                </div>
                <div
                  class="w-1/3 mx-1 justify-center align-center flex flex-col"
                  style="border: 1px solid #8080808c"
                >
                  <div class="flex p-3 gap-x-2 justify-center align-center">
                    <span style="color: green" class="material-icons total py-1"
                      >hourglass_bottom</span
                    >
                    <span>Kalan Süre</span>
                  </div>
                  <span
                    style="
                      font-size: 19px;
                      font-weight: bold;
                      text-align: center;
                    "
                    >{{
                      kalanCalismaSuresi(
                        formatTime(totalOfflineTime),
                        calisilanSaat
                      )
                    }}</span
                  >
                </div>
              </div>
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Çalışma Saati</label
              >
              <vs-input-number color="danger" v-model="selected.workHour" />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col sm:w-1/2 w-full mb-2 z-10">
              <label
                for=""
                class="vs-select--label input-select-label-primary--active"
                >Tarih</label
              >
              <div class="flex gap-x-1 items-center">
                <vs-button
                  @click="changeTarih('azalt')"
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-chevron-left"
                ></vs-button>
                <datepicker
                  class="datePick w-10/12"
                  v-model="selected.date"
                  placeholder="Tarih Seçin"
                  :language="tr"
                  :format="'dd/MM/yyyy'"
                  monday-first
                >
                </datepicker>
                <vs-button
                  @click="changeTarih('artır')"
                  class=""
                  color="success"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-chevron-right"
                >                </vs-button>
              </div>
              <label
                for=""
                class="vs-select--label input-select-label-primary--active mt-4"
                >Çalışma Tipi</label
              >
              <div class="flex gap-x-6">
                <vs-radio
                  v-for="(work, index) in workType"
                  :key="index"
                  v-model="selected.workType"
                  vs-name="radios1"
                  :vs-value="work.KOD"
                  >{{ work.AD }}</vs-radio
                >
                <!-- <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Mesai Dışı">Mesai Dışı</vs-radio>
                <vs-radio v-model="selected.workType" vs-name="radios1" vs-value="Freelance">Freelance</vs-radio> -->
              </div>
            </div>
            <div class="vx-col sm:w-1/2 w-full mb-6">
              <label
                for=""
                class="vs-select--label input-select-label-primary--active"
                >Müşteri İçin Açıklama</label
              >
              <vs-textarea
                height="200px"
                placeholder=""
                v-model="selected.description"
              />
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full md:w-2/12 mb-2">
              <span
                class="kriter-label"
                :class="{ 'kriter-label-error': isKaydetKriterLabelError('masrafTutar') }"
                >Masraf Tutarı</span
              >
              <div class="kriter-input-wrap">
                <PriceEditInput
                  ref="masrafTutarAdd"
                  v-model="selected.masrafTutar"
                  input-class="w-full kriter-price-input"
                />
                <button
                  v-if="hasMasrafTutarKriter(selected.masrafTutar)"
                  type="button"
                  class="kriter-clear-btn"
                  title="Temizle"
                  @click="clearKriter('masrafTutar', 'add')"
                >
                  ×
                </button>
              </div>
            </div>
            <div class="vx-col w-full md:w-10/12 mb-2">
              <span
                class="kriter-label"
                :class="{ 'kriter-label-error': isKaydetKriterLabelError('masrafAciklama') }"
                >Masraf Açıklama</span
              >
              <div class="kriter-input-wrap">
                <vs-input
                  v-model="selected.masrafAciklama"
                  class="w-full kriter-input"
                  placeholder="Yol, konaklama vb."
                />
                <button
                  v-if="hasTextKriter(selected.masrafAciklama)"
                  type="button"
                  class="kriter-clear-btn"
                  title="Temizle"
                  @click="clearKriter('masrafAciklama', 'add')"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
          <div class="vx-row">
            <div class="vx-col w-full mb-6">
              <vs-button
                @click="saveWork"
                class="w-full"
                :color="'#FF5900'"
                :gradient-color-secondary="'#CC0505'"
                type="gradient"
                :disabled="checkValidate()"
                >Kaydet</vs-button
              >
            </div>
          </div>
        </div>
      </div>
      <!-- İş Ekleme -->

      <!-- Proje Ekleme -->
      <div
        v-if="routePath == 'project'"
        :key="'project'"
        style="min-height: 90vh"
        class="vs-con-loading__container"
        id="projectRows"
      >
        <div
          class="flex w-full justify-between mb-4"
          v-if="subComponent == 'selectProject'"
        >
          <vs-button
            icon-pack="feather"
            icon="icon-arrow-left-circle"
            @click="routeList.pop()"
            :color="colorx"
            :gradient-color-secondary="colorx2"
            type="gradient"
            style="align-self: start"
            v-if="!addSelectedProject"
            >{{ routeList[routeList.length - 2].name }}</vs-button
          >
          <vs-button
            icon-pack="feather"
            icon="icon-arrow-left-circle"
            @click="addSelectedProject = null"
            :color="colorx"
            :gradient-color-secondary="colorx2"
            type="gradient"
            style="align-self: start"
            v-else
            >Proje Listesine Dön</vs-button
          >

          <!-- <div v-if="addSelectedProject" class="w-1/3">
            <label for="" class="vs-select--label input-select-label-primary--active">Proje</label>
            <div class="font-bold p-3 text-primary flex justify-between items-center "
              style="border-radius:5px;border:solid 1px rgba(var(--vs-primary), 1);">
              {{
                addSelectedProject.PROJE_ADI
              }}
              <feather-icon icon="XIcon" svgClasses="h-5 w-5" class="cursor-pointer"
                @click="addSelectedProject = null" />
            </div>
          </div> -->
          <div>
            <h2 class="text-primary">
              {{ asamaGoster ? "Aşama Listesi" : "Proje Listesi" }}
            </h2>
          </div>
          <div class="flex flex-row gap-x-4">
            <vs-button
              @click="refreshList"
              :color="colorx"
              :gradient-color-secondary="colorx2"
              type="gradient"
              icon-pack="feather"
              icon="icon-refresh-cw"
            >
            </vs-button>
            <vs-button
              color="danger"
              type="gradient"
              icon="add"
              @click="subComponent = 'addProject'"
              v-if="subComponent == 'selectProject' && !addSelectedProject"
              >Proje Ekle</vs-button
            >
          </div>
        </div>
        <div
          class="flex w-full justify-start mb-4"
          v-if="subComponent == 'addProject'"
        >
          <vs-button
            icon-pack="feather"
            icon="icon-arrow-left-circle"
            @click="subComponent = 'selectProject'"
            :color="colorx"
            :gradient-color-secondary="colorx2"
            type="gradient"
            >Proje Seçimine Dön</vs-button
          >
        </div>

        <div
          class="flex justify-center w-full items-center"
          v-if="subComponent == 'selectProject'"
        >
          <div class="flex flex-col w-full gap-y-4" v-if="!addSelectedProject">
            <!-- <label for="" class="w-full text-center vs-select--label input-select-label-primary--active">Proje
              Seç</label>
            <vs-select @input-change="searchProjectName" autocomplete class="w-full" v-model="addSelectedProject"
              :noData="'Veri Yok'">
              <vs-select-item :key="index" :value="item" :text="item.PROJE_ADI"
                v-for="item, index in projectNameList" />
            </vs-select> -->
            <div class="flex flex-row gap-x-2 items-end">
              <vs-button
                color="danger"
                size="small"
                @click="asamaGoster = !asamaGoster"
              >
                {{
                  !asamaGoster
                    ? "Aşama Listesini Görüntüle"
                    : "Proje Listesini Görüntüle"
                }}</vs-button
              >
              <vs-select
                autocomplete
                v-model="asamaUser"
                :noData="'Veri Yok'"
                v-if="asamaGoster"
                class="kisiSec"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD || item.KOD"
                  v-for="(item, index) in erpUserList"
                />
              </vs-select>
              <div
                class="flex flex-row items-center gap-x-2 h-full p-2 pb-0"
                style="background-color: floralwhite"
              >
                <vs-button
                  color="dark"
                  size="small"
                  @click="selectedStatu = statu.KOD.trim()"
                  v-for="(statu, index) in statuList"
                  :type="
                    selectedStatu.includes(statu.KOD.trim()) ? 'filled' : 'line'
                  "
                  :key="index"
                  >{{ statu.KOD }}</vs-button
                >
                <feather-icon
                  icon="XCircleIcon"
                  svgClasses="h-8 w-8 cursor-pointer"
                  style="color: red"
                  class=""
                  v-if="!canISeeDrag()"
                  @click="resetStatu"
                />
              </div>
            </div>
            <table class="w-full tableProjectList" v-if="!asamaGoster">
              <colgroup>
                <col style="width: 150px" />
                <col style="width: 200px" />
                <col style="width: 200px" />
                <col style="min-width: 350px" />
                <col style="width: 150px" />
                <col style="width: 150px" />
                <col style="width: min-content" />
                <col style="width: auto" />
              </colgroup>
              <tr class="firstTr">
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.EVRAKNO"
                    :noData="'Veri Yok'"
                    placeholder="Evrak No Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.EVRAKNO)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.MUSTERIKODU_AD"
                    :noData="'Veri Yok'"
                    placeholder="Müşteri Adı Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.MUSTERIKODU_AD)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.PROJE_ADI"
                    :noData="'Veri Yok'"
                    placeholder="Proje Adı Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.PROJE_ADI)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-input
                    class="w-full"
                    placeholder="Açıklama Ara"
                    v-model="filterProject.PROJE_ACIKLAMASI"
                  />
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.PROJE_SORUMLUSU"
                    :noData="'Veri Yok'"
                    placeholder="Proje Sorumlusu Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.PROJE_SORUMLUSU)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.PROJE_DURUMU"
                    :noData="'Veri Yok'"
                    placeholder="Proje Durumu Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.PROJE_DURUMU)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="filterProject.TALEP_EDEN_KISI"
                    :noData="'Veri Yok'"
                    placeholder="Talep Eden Kişi Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          allProjectList.map((evrak) => evrak.TALEP_EDEN_KISI)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td style="align-content: start">
                  <datepicker
                    class="datePick"
                    placeholder="Tarih Seçin"
                    :language="tr"
                    monday-first
                    v-model="filterProject.TARIH"
                    :date-format="{
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    }"
                    position="right"
                    :showClearButton="true"
                    @reset="filterProject.TARIH = ''"
                  >
                  </datepicker>
                </td>
                <td>
                  <vs-button
                    @click="clearAllFilter"
                    :color="colorx"
                    :gradient-color-secondary="colorx2"
                    type="gradient"
                    icon-pack="feather"
                    icon="icon-filter"
                  >
                  </vs-button>
                </td>
              </tr>
              <tr>
                <th>Evrak No</th>
                <th>Muşeri Adı</th>
                <th>Proje Adı</th>
                <th>Proje Amacı / Açıklaması</th>
                <th>Proje Sorumlusu</th>
                <th>Proje Durumu</th>
                <th>Talep Eden Kişi</th>
                <th>Tarih</th>
                <th>
                  Seç <br />
                  Düzenle
                </th>
              </tr>

              <tr
                v-for="project in filteredAllProject"
                :key="project.EVRAKNO"
                :class="getClassForStatus(project.PROJE_DURUMU)"
              >
                <td>
                  {{ project.EVRAKNO }}
                </td>
                <td>
                  {{ project.MUSTERIKODU_AD }}
                </td>
                <td>
                  {{ project.PROJE_ADI }}
                </td>
                <td>
                  {{ project.PROJE_ACIKLAMASI }}
                </td>
                <td>
                  {{ project.PROJE_SORUMLUSU }}
                </td>
                <td>
                  {{ project.PROJE_DURUMU }}
                </td>
                <td>
                  {{ project.TALEP_EDEN_KISI }}
                </td>
                <td>
                  {{ getTarih(project.TARIH) }}
                </td>
                <td>
                  <vs-button icon="list" @click="addSelectedProject = project"
                    >Detaylar</vs-button
                  >
                </td>
              </tr>
            </table>
            <table class="w-full tableProjectList" v-else>
              <colgroup>
                <col style="width: auto" />
                <col style="width: 150px" />
                <col style="width: 200px" />
                <col style="width: 200px" />
                <col style="min-width: 350px" />
                <col style="width: 150px" />
                <col style="width: 150px" />
                <col style="width: min-content" />
                <col style="width: auto" />
                <col style="width: auto" />
              </colgroup>
              <tr class="firstTr">
                <td v-if="canISeeDrag() && dragVisible()"></td>
                <td v-else></td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="asamaFilter.EVRAKNO"
                    :noData="'Veri Yok'"
                    placeholder="Evrak No Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(asamaList.map((evrak) => evrak.EVRAKNO)),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="asamaFilter.MUSTERIKODU_AD"
                    :noData="'Veri Yok'"
                    placeholder="Müşteri Adı Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          asamaList.map((evrak) => evrak.MUSTERIKODU_AD)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="asamaFilter.PROJE_ADI"
                    :noData="'Veri Yok'"
                    placeholder="Proje Adı Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(asamaList.map((evrak) => evrak.PROJE_ADI)),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-input
                    class="w-full"
                    placeholder="Açıklama Ara"
                    v-model="asamaFilter.ASAMA_TANIMI"
                  />
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="asamaFilter.ASAMA_DURUMU"
                    :noData="'Veri Yok'"
                    placeholder="Proje Sorumlusu Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(
                          asamaList.map((evrak) => evrak.ASAMA_DURUMU)
                        ),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="asamaFilter.ATANAN_KISI"
                    :noData="'Veri Yok'"
                    placeholder="Proje Durumu Filtrele"
                    multiple
                  >
                    <vs-select-item
                      :key="index"
                      :value="evrakNo"
                      :text="evrakNo"
                      v-for="(evrakNo, index) in [
                        ...new Set(asamaList.map((evrak) => evrak.ATANAN_KISI)),
                      ]"
                    />
                  </vs-select>
                </td>
                <td>
                  <!-- <vs-select autocomplete class="w-full" v-model="asamaFilter.TAHMINI_SURE" :noData="'Veri Yok'"
                    placeholder="Talep Eden Kişi Filtrele" multiple>
                    <vs-select-item :key="index" :value="evrakNo" :text="evrakNo"
                      v-for="evrakNo, index in [...new Set(asamaList.map(evrak => evrak.TAHMINI_SURE))]" />
                  </vs-select> -->
                </td>
                <td style="align-content: start">
                  <datepicker
                    class="datePick"
                    placeholder="Tarih Seçin"
                    :language="tr"
                    monday-first
                    v-model="asamaFilter.ATAMA_TARIHI"
                    :date-format="{
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    }"
                    position="right"
                    :showClearButton="true"
                    @reset="asamaFilter.ATAMA_TARIHI = ''"
                  >
                  </datepicker>
                </td>
                <td></td>
                <td>
                  <vs-button
                    @click="clearAllFilter"
                    :color="colorx"
                    :gradient-color-secondary="colorx2"
                    type="gradient"
                    icon-pack="feather"
                    icon="icon-filter"
                  >
                  </vs-button>
                </td>
              </tr>
              <tr>
                <th v-if="canISeeDrag() && dragVisible()">Sırala</th>
                <th v-else></th>
                <th>Prj.Evrak No</th>
                <th>Muşeri Adı</th>
                <th>Proje Adı</th>
                <th>Aşama Tanımı</th>
                <th>Aşama Durumu</th>
                <th>Atanan Kişi</th>
                <th>Tahmini Süre</th>
                <th>Atama Tarihi</th>
                <th>Bağlı Dosyalar</th>
                <th>
                  Çalışma <br />
                  Ekle
                </th>
              </tr>
              <draggable
                v-model="filteredAsamaList"
                tag="tbody"
                :handle="'.handle'"
                ghost-class="ghost"
                @end="onDragEnd"
              >
                <tr
                  v-for="(asama, index) in filteredAsamaList"
                  :key="index"
                  :class="getClassForStatus(asama.ASAMA_DURUMU)"
                >
                  <td class="handle" v-if="canISeeDrag() && dragVisible()">
                    ☰ &nbsp;
                    {{ asama.SIRANO }}
                  </td>
                  <td v-else></td>
                  <td>{{ asama.EVRAKNO }}</td>
                  <td>{{ asama.MUSTERIKODU_AD }}</td>
                  <td>{{ asama.PROJE_ADI }}</td>
                  <td>{{ asama.ASAMA_TANIMI }}</td>
                  <td>
                    <select
                      name=""
                      id=""
                      @change="changeAsamaDurumInLıst(asama, $event)"
                      style="border: none; padding: 5px 7px"
                    >
                      <option
                        v-for="(item, index) in statuList"
                        :key="index"
                        :value="item.KOD.trim()"
                        :selected="asama.ASAMA_DURUMU == item.KOD.trim()"
                      >
                        {{ item.KOD.trim() }}
                      </option>
                    </select>
                    <!-- <vs-select autocomplete class="w-full mt-4" @change="deneme" v-model="asama.ASAMA_DURUMU">
                      <vs-select-item :key="index" :value="item.KOD.trim()" :text="item.KOD"
                        v-for="item, index in statuList" />
                    </vs-select> -->
                  </td>
                  <td>{{ asama.ATANAN_KISI }}</td>
                  <td>{{ asama.TAHMINI_SURE }}</td>
                  <td>{{ getTarih(asama.ATAMA_TARIHI) }}</td>
                  <td>
                    <div v-if="getDocs(asama).length > 0">
                      <div v-for="doc in getDocs(asama)" :key="doc.ID">
                        <div
                          class="p-2 flex flex-row items-center justify-between docDiv"
                        >
                          <u>DOC{{ doc.TRNUM }}</u>
                          <div style="width: 70px" class="flex flex-row">
                            <vs-button
                              size="small"
                              radius
                              color="primary"
                              type="gradient"
                              icon-pack="feather"
                              class="ml-2"
                              style="cursor: pointer"
                              icon="icon-eye"
                              @click="openFileUpload(doc, asama)"
                            ></vs-button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <vs-button
                      style="font-size: 10px"
                      type="gradient"
                      @click="addWork(asama)"
                      color="danger"
                    >
                      Çalışma Ekle
                    </vs-button>
                  </td>
                </tr>
              </draggable>
            </table>
          </div>
        </div>
        <!-- proje bilgileri -->
        <div
          class="project-card"
          v-if="
            subComponent == 'selectProject' &&
            addSelectedProject &&
            projectRowInfo[0]
          "
        >
          <div class="card-header">
            <span class="document-number">{{ projectRowInfo[0].EVRAKNO }}</span>
            <span class="date">{{ getDate(projectRowInfo[0].TARIH) }}</span>
          </div>
          <div class="card-body">
            <h3 class="project-title">{{ projectRowInfo[0].PROJE_ADI }}</h3>
            <p class="customer-name">
              <b>Müşteri: </b> {{ projectRowInfo[0].MUSTERIKODU_AD }}
            </p>
            <p class="project-description">
              {{ projectRowInfo[0].PROJE_ACIKLAMASI }}
            </p>
          </div>
        </div>

        <!-- proje bilgileri -->
        <!-- satır ekle -->
        <div
          class="flex flex-col vs-con-loading__container"
          v-if="subComponent == 'selectProject' && addSelectedProject"
          style="padding-bottom: 20vh"
        >
          <div
            class="flex flex-row items-center gap-x-2 h-full p-2 pb-0 mb-2"
            style="background-color: floralwhite"
          >
            <vs-button
              color="dark"
              size="small"
              @click="selectedAsamaStatu = statu.KOD.trim()"
              v-for="(statu, index) in statuList"
              :type="
                selectedAsamaStatu.includes(statu.KOD.trim())
                  ? 'filled'
                  : 'line'
              "
              :key="index"
              >{{ statu.KOD }}</vs-button
            >
            <feather-icon
              icon="XCircleIcon"
              svgClasses="h-8 w-8 cursor-pointer"
              style="color: red"
              class=""
              @click="
                () => {
                  $store.commit('d7kWorkListStore/resetSelectedAsamaStatu');
                }
              "
            />
          </div>
          <table class="w-full tableList">
            <tr>
              <th>TrNum</th>
              <th>Atanan Kişi</th>
              <th>Atama Tarihi</th>
              <th>Tahmini Süre</th>
              <th>Platform</th>
              <th>Aşama Tanımı</th>
              <th>Açıklama</th>
              <th>Hangi Aşamada</th>
              <th>Beklediği Aşama</th>
              <th>Bağlı Dosyalar</th>
              <th>Dosya Yükle</th>
              <th>Sil</th>
            </tr>
            <tr
              v-for="(row, index) in filteredAsamaRow"
              :class="getClassForStatus(row.ASAMA_DURUMU)"
              :key="row.ID"
            >
              <td>
                {{ row.TRNUM }}
              </td>
              <td>
                <vs-select
                  autocomplete
                  class="w-full"
                  v-model="row.ATANAN_KISI"
                  :noData="'Veri Yok'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD || item.KOD"
                    v-for="(item, index) in erpUserList"
                  />
                </vs-select>
              </td>
              <td>
                <datepicker
                  class="w-full datePick"
                  v-model="row.ATAMA_TARIHI"
                  placeholder="Tarih Seçin"
                  :language="tr"
                  monday-first
                  :date-format="{
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  }"
                >
                </datepicker>
              </td>
              <td>
                <vs-input-number
                  class=""
                  size="medium"
                  v-model="row.TAHMINI_SURE"
                  icon-inc="expand_less"
                  icon-dec="expand_more"
                />
              </td>
              <td>
                <vs-select
                  autocomplete
                  class="w-full"
                  v-model="row.PLATFORM"
                  :noData="'Veri Yok'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD || item.KOD"
                    v-for="(item, index) in rowPlatformList"
                  />
                </vs-select>
              </td>
              <td><vs-textarea v-model="row.ASAMA_TANIMI" height="100px" /></td>
              <td><vs-textarea v-model="row.ACIKLAMA" height="100px" /></td>
              <td>
                <vs-select
                  autocomplete
                  class="w-full"
                  v-model="row.ASAMA_DURUMU"
                  :noData="'Veri Yok'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD || item.KOD"
                    v-for="(item, index) in rowStageList"
                  />
                </vs-select>
              </td>
              <td>
                <vs-select
                  class=""
                  label=""
                  v-model="row.BEKLEDIGI_ASAMA"
                  :noData="'Veri Yok'"
                  autocomplete
                  v-if="row.TRNUM && row.TRNUM !== '0'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item"
                    v-for="(item, index) in trNumList.filter((tr) => {
                      return tr !== row.TRNUM;
                    })"
                  />
                </vs-select>
                <div v-else>
                  Beklediği Aşamayı Seçmek İçin Satırları Kaydedin
                </div>
              </td>
              <td>
                <div class="file-upload">
                  <div
                    class="docTd gap-y-2"
                    style="height: 100px; max-height: 100px"
                  >
                    <div
                      v-if="
                        dokumanlar[projectRowInfo[0].EVRAKNO].filter((doc) => {
                          return doc.OR_TRNUM == row.TRNUM;
                        }).length > 0
                      "
                    >
                      <div
                        :key="doc.ID"
                        v-for="doc in (dokumanlar[projectRowInfo[0].EVRAKNO]
                          ? dokumanlar[projectRowInfo[0].EVRAKNO]
                          : []
                        ).filter((doc) => {
                          return doc.OR_TRNUM == row.TRNUM;
                        })"
                      >
                        <div
                          class="p-2 flex flex-row items-center justify-between docDiv"
                        >
                          <u>DOC{{ doc.TRNUM }}</u>
                          <div style="width: 70px" class="flex flex-row">
                            <vs-button
                              size="small"
                              radius
                              color="primary"
                              type="gradient"
                              icon-pack="feather"
                              class="ml-2"
                              style="cursor: pointer"
                              icon="icon-eye"
                              @click="openFileUpload(doc)"
                            ></vs-button>
                            <vs-button
                              size="small"
                              radius
                              color="dark"
                              type="gradient"
                              icon-pack="feather"
                              class="ml-2"
                              style="cursor: pointer"
                              icon="icon-x-circle"
                              @click="
                                deleteFile(
                                  doc.FULLFILENAME,
                                  doc.TRNUM,
                                  doc.OR_TRNUM
                                )
                              "
                            ></vs-button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-else>Bağlı Dosya Bulunmuyor</div>
                  </div>
                  <!-- <vs-button id="fileButton" class="vs-con-loading__container"
                    @click="openFileUpload">Dökümanlar</vs-button> -->
                </div>
              </td>
              <td>
                <div class="flex justify-center">
                  <vs-button
                    radius
                    color="danger"
                    type="gradient"
                    icon-pack="feather"
                    icon="icon-upload"
                    @paste="handlePaste(index, $event)"
                    id="uploadButton"
                    class="vs-con-loading__container"
                    @click="triggerFileInput(index)"
                    :disabled="uploadButton"
                    >x</vs-button
                  >
                  <input
                    type="file"
                    @change="handleFileChange($event, row.TRNUM)"
                    style="display: none"
                    :ref="'uploadInput' + index"
                  />
                </div>
              </td>
              <td>
                <vs-button
                  radius
                  color="danger"
                  type="gradient"
                  icon="delete"
                  @click="deleteRow(index, row.TRNUM)"
                ></vs-button>
              </td>
            </tr>
          </table>
          <vs-button
            radius
            style="
              bottom: 100px;
              right: 30px;
              position: fixed;
              width: 50px;
              height: 50px;
              z-index: 1000;
              padding: 0px;
            "
            class="items-center rightButton"
            @click="addRow"
            :color="'#FF5900'"
            :gradient-color-secondary="'#CC0505'"
            type="gradient"
          >
            <feather-icon
              icon="PlusIcon"
              svgClasses="text-white stroke-current w-5 h-5"
              class="asamaIcon"
            />
            <span class="asama">Aşama Ekle</span>
          </vs-button>
          <div class="flex w-full justify-end mt-2">
            <vs-button
              color="primary"
              type="gradient"
              icon="save"
              @click="saveRows()"
              >Kaydet</vs-button
            >
          </div>
        </div>
        <!-- satır ekle -->

        <!-- proje ekle -->
        <div
          class="flex flex-col vs-con-loading__container overflow-visible"
          v-if="subComponent == 'addProject'"
          id="projectAdd"
        >
          <div class="vx-row w-full">
            <div class="vx-col w-full">
              <datepicker
                class="datePick w-1/3"
                v-model="project.date"
                placeholder="Tarih Seçin"
                :language="tr"
                :format="'dd/MM/yyyy'"
                monday-first
              >
              </datepicker>
            </div>
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Proje Adı</label
              >
              <vs-input class="w-full" v-model="project.name" />
            </div>
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Platform</label
              >
              <vs-select
                autocomplete
                class="w-full"
                v-model="project.platform"
                :noData="'Veri Yok'"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD || item.KOD"
                  v-for="(item, index) in platformList"
                />
              </vs-select>
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Statü</label
              >
              <vs-select
                autocomplete
                class="w-full"
                v-model="project.statu"
                :noData="'Veri Yok'"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD || item.KOD"
                  v-for="(item, index) in statuList"
                />
              </vs-select>
            </div>
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Öncelik</label
              >
              <vs-input class="w-full" v-model="project.priority" />
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Proje Amacı / Açıklama</label
              >
              <vs-textarea v-model="project.description" height="200px" />
            </div>
            <div class="vx-col w-1/2">
              <div class="w-full">
                <label
                  for=""
                  class="text-center vs-select--label input-select-label-primary--active"
                  >Müşteri</label
                >
                <vs-select
                  @input-change="search"
                  autocomplete
                  class="w-full"
                  v-model="project.customer"
                  :noData="'Veri Yok'"
                >
                  <vs-select-item
                    :key="index"
                    :value="item"
                    :text="item.AD"
                    v-for="(item, index) in customerOption"
                  />
                </vs-select>
              </div>
              <div class="w-full">
                <label
                  for=""
                  class="text-center vs-select--label input-select-label-primary--active"
                  >Başlangıç Tarihi</label
                >
                <datepicker
                  class="datePick w-full"
                  v-model="project.startDate"
                  placeholder="Tarih Seçin"
                  :language="tr"
                  :format="'dd/MM/yyyy'"
                  monday-first
                >
                </datepicker>
              </div>
              <div class="w-full">
                <label
                  for=""
                  class="text-center vs-select--label input-select-label-primary--active"
                  >Proje Tamamlama Tarihi</label
                >
                <datepicker
                  class="datePick w-full"
                  v-model="project.endDate"
                  placeholder="Tarih Seçin"
                  :language="tr"
                  :format="'dd/MM/yyyy'"
                  monday-first
                >
                </datepicker>
              </div>
            </div>
          </div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Talep Eden Kişi</label
              >
              <vs-input class="w-full" v-model="project.requester" />
            </div>
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Müşteriye Verilen Termin</label
              >
              <datepicker
                class="datePick w-full"
                v-model="project.deadLine"
                placeholder="Tarih Seçin"
                :language="tr"
                :format="'dd/MM/yyyy'"
                monday-first
              >
              </datepicker>
            </div>
          </div>
          <div class="vx-row w-full"></div>
          <div class="vx-row w-full">
            <div class="vx-col w-1/2">
              <label
                for=""
                class="w-full text-center vs-select--label input-select-label-primary--active"
                >Ön Görülen Saat</label
              >
              <vs-input-number
                v-model="project.plannedTime"
                icon-inc="expand_less"
                icon-dec="expand_more"
              />
            </div>
            <div class="vx-col w-1/2">
              <label
                for=""
                class="text-center vs-select--label input-select-label-primary--active"
                >Proje Sorumlusu</label
              >
              <vs-select
                autocomplete
                class="w-full"
                v-model="project.responsible"
                :noData="'Veri Yok'"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.AD || item.KOD"
                  v-for="(item, index) in erpUserList"
                />
              </vs-select>
            </div>
          </div>
          <vs-button
            :disabled="checkValidate('Project')"
            @click="saveProject"
            class="w-full mt-8"
            :color="'#FF5900'"
            :gradient-color-secondary="'#CC0505'"
            type="gradient"
            >Projeyi Kaydet</vs-button
          >
        </div>
        <!-- proje ekle -->
      </div>
      <!-- Proje Ekleme -->
    </TransitionGroup>
    <vs-popup
      title="DÜZENLE"
      class="d7k-is-listesi-edit-popup"
      :active.sync="editPopUp"
      v-if="editedWork[0]"
    >
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Firma</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              autocomplete
              @input-change="search"
              class="selectExample"
              v-model="editedWork[0].CH_KODU"
              label
              width="100%"
            >
              <vs-select-item
                :value="editedWork[0].CH_KODU"
                :text="editedWork[0].CH_ADI"
              />
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in customerOption"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>D7K Sistemi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              autocomplete
              v-model="editedWork[0].SISTEM"
              class="selectExample"
              label
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in systemList"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Hizmet Kategorisi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full gap-x-4 flex">
            <vs-radio v-model="editedWork[0].ISTYPE" vs-value="Proje"
              >Proje Çalışması</vs-radio
            >
            <vs-radio v-model="editedWork[0].ISTYPE" vs-value="Destek"
              >Destek Hizmeti</vs-radio
            >
            <vs-radio v-model="editedWork[0].ISTYPE" vs-value="Geliştirme Talebi"
              >Geliştirme Talebi</vs-radio
            >
            <vs-radio v-model="editedWork[0].ISTYPE" vs-value="Masraf"
              >Masraf</vs-radio
            >
          </div>
        </div>
        <div class="vx-row mb-6" v-if="editedWork[0].ISTYPE == 'Proje'">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Proje</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              @input-change="searchProject"
              autocomplete
              v-model="editedWork[0].PROJE"
              class="selectExample"
              label
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item.ARTNO"
                :text="item.PROJE_ADI_ASAMA_TANIMI"
                v-for="(item, index) in projectList"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Tarih</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <datepicker
              style="margin-bottom: 20px"
              v-model="editedWork[0].BASTARIH"
              :language="tr"
              :date-format="{
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
              }"
              monday-first
            >
            </datepicker>
          </div>
        </div>
        <div class="vx-row mb-6" v-if="isAdmin">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Oluşturan</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              :key="'olusturan-' + editedWork[0].EVRAKNO"
              v-model="editedWork[0].OLUSTURAN"
              autocomplete
              class="selectExample"
              width="100%"
            >
              <vs-select-item
                v-if="editedWork[0].OLUSTURAN"
                :value="editedWork[0].OLUSTURAN"
                :text="getOlusturanDisplayText(editedWork[0].OLUSTURAN)"
              />
              <vs-select-item
                :key="'erp-user-' + index"
                :value="getErpUserSelectValue(item)"
                :text="getErpUserOptionText(item)"
                v-for="(item, index) in erpUserList"
                v-show="
                  getErpUserSelectValue(item) !== editedWork[0].OLUSTURAN
                "
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Açıklama</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-textarea
              v-model="editedWork[0].ACIKLAMA"
              placeholder="Açıklama"
            />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Tipi</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              v-model="editedWork[0].CALISMA_TIPI"
              autocomplete
              class="selectExample w-full"
              style="margin-bottom: 30px"
            >
              <vs-select-item
                class="selectExample w-full"
                :key="index"
                :value="item.KOD"
                :text="item.AD"
                v-for="(item, index) in workType"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].PERSONEL_SAAT" />
          </div>
        </div>
        <div class="vx-row mb-6" v-if="isAdmin">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Revize Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].REVIZE_SAAT" />
          </div>
        </div>
        <div class="vx-row mb-6" v-if="isAdmin">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Masraf Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="editedWork[0].MASRAF_SAAT" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col w-full md:w-2/12">
            <span class="kriter-label">Masraf Tutarı</span>
            <div class="kriter-input-wrap">
              <PriceEditInput
                :key="'edit-masraf-' + editedWork[0].EVRAKNO"
                ref="masrafTutarEdit"
                v-model="editedWork[0].MASRAF_TUTAR"
                input-class="w-full kriter-price-input"
              />
              <button
                v-if="hasMasrafTutarKriter(editedWork[0].MASRAF_TUTAR)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('masrafTutar', 'edit')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full md:w-10/12">
            <span class="kriter-label">Masraf Açıklama</span>
            <div class="kriter-input-wrap">
              <vs-input
                v-model="editedWork[0].MASRAF_ACIKLAMA"
                class="w-full kriter-input"
                placeholder="Yol, konaklama vb."
              />
              <button
                v-if="hasTextKriter(editedWork[0].MASRAF_ACIKLAMA)"
                type="button"
                class="kriter-clear-btn"
                title="Temizle"
                @click="clearKriter('masrafAciklama', 'edit')"
              >
                ×
              </button>
            </div>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveEditedWork()"
              >Düzenlemeyi Kaydet</vs-button
            >
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup title="Fatura" :active.sync="faturaPopup">
      <vs-button
        color="success"
        class="w-full"
        type="gradient"
        @click="addFatura('')"
        >Fatura Oluştur</vs-button
      >
      <DxDataGrid
        :data-source="faturalar"
        :show-borders="true"
        :remote-operations="false"
        ref="faturaDataGrid"
        :word-wrap-enabled="true"
        :column-min-width="50"
        :allow-column-reordering="true"
        :column-auto-width="true"
        :allow-column-resizing="true"
      >
        <!-- <DxSelection mode="multiple" :allowSelectAll="true" :width="40" /> -->
        <DxColumnChooser :enabled="true" />
        <DxLoadPanel :enabled="true" />
        <DxPaging :page-size="50" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
        />
        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          mode="grid"
          :allow-deleting="false"
          :use-icons="false"
        />
        <DxColumnFixing :enabled="true" />
        <DxFilterPanel :visible="true" />
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxColumn data-field="EVRAKNO" caption="Evrak No" />
        <DxColumn data-field="MUSTERI" caption="Müşteri" />
        <DxColumn data-field="ORJ_TARIH" caption="Orjinal Tarih" />
        <DxColumn
          data-field="SAAT"
          caption="Saat"
          data-type="number"
          format="#,##0.##"
        />
        <DxColumn data-field="TARIH" caption="Tarih" />
        <DxColumn
          caption="Fatura"
          width="auto"
          :fixed="true"
          fixedPosition="right"
          cell-template="fatura"
        />
        <template #fatura="{ data }">
          <div>
            <vs-button
              color="danger"
              type="gradient"
              @click="addFatura(data.data.EVRAKNO)"
              >Faturaya Ekle</vs-button
            >
          </div>
        </template>
      </DxDataGrid>
    </vs-popup>
    <vs-popup title="Mail" :active.sync="mailPopup">
      <DxDataGrid
        :data-source="faturalar"
        :show-borders="true"
        :remote-operations="false"
        ref="mailDataGrid"
        :word-wrap-enabled="true"
        :column-min-width="50"
        :allow-column-reordering="true"
        :column-auto-width="true"
        :allow-column-resizing="true"
      >
        <!-- <DxSelection mode="multiple" :allowSelectAll="true" :width="40" /> -->
        <DxColumnChooser :enabled="true" />
        <DxLoadPanel :enabled="true" />
        <DxPaging :page-size="50" />
        <DxPager
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
        />
        <DxEditing
          :allow-updating="false"
          :allow-adding="false"
          mode="grid"
          :allow-deleting="false"
          :use-icons="false"
        />
        <DxColumnFixing :enabled="true" />
        <DxFilterPanel :visible="true" />
        <DxFilterRow :visible="true" />
        <DxHeaderFilter :visible="true" />
        <DxExport :enabled="true" :allow-export-selected-data="true" />
        <DxColumn data-field="EVRAKNO" caption="Evrak No" />
        <DxColumn data-field="MUSTERI" caption="Müşteri" />
        <DxColumn data-field="ORJ_TARIH" caption="Orjinal Tarih" />
        <DxColumn
          data-field="SAAT"
          caption="Saat"
          data-type="number"
          format="#,##0.##"
        />
        <DxColumn data-field="TARIH" caption="Tarih" />
        <DxColumn
          caption="Fatura"
          width="auto"
          :fixed="true"
          fixedPosition="right"
          cell-template="fatura"
        />
        <template #fatura="{ data }">
          <div class="flex gap-x-2">
            <vs-button
              color="success"
              type="gradient"
              @click="testMail(data.data.EVRAKNO)"
              >Test</vs-button
            >
            <vs-button
              color="danger"
              type="gradient"
              @click="sendMail(data.data.EVRAKNO)"
              >Mail</vs-button
            >
          </div>
        </template>
      </DxDataGrid>
    </vs-popup>
    <vs-popup title="Dosya Görüntüle" :active.sync="fileUploadPopUp">
      <!-- Resim gösterimi -->
      <div
        v-if="fileType == 'image'"
        class="d-flex w-full justify-center flex-col"
      >
        <!-- Navigasyon butonları (birden fazla resim varsa) -->
        <div
          v-if="filteredImages && filteredImages.length > 1 && !asamaGoster"
          class="flex flex-row w-full justify-between mb-2"
        >
          <button
            @click="surfImage('prev')"
            style="border: none; background: none; cursor: pointer"
          >
            <feather-icon icon="ArrowLeftIcon" svgClasses="h-8 w-8" />
          </button>
          <button
            @click="surfImage('next')"
            style="border: none; background: none; cursor: pointer"
          >
            <feather-icon icon="ArrowRightIcon" svgClasses="h-8 w-8" />
          </button>
        </div>
        <!-- Resim -->
        <div
          class="d-flex w-full justify-center items-center"
          style="min-height: 400px"
        >
          <img
            :src="fileUrl"
            alt="Dosya Görüntüle"
            @error="setDefaultIcon"
            @click="handleZoom"
            :style="{
              maxHeight: '70vh',
              maxWidth: '90%',
              cursor: 'pointer',
              transform: `scale(${scale})`,
              transition: 'transform 0.3s',
            }"
          />
        </div>
        <div class="vx-col w-full text-center mt-2">
          <small style="color: #666"
            >Resme tıklayarak yakınlaştırabilirsiniz</small
          >
        </div>
      </div>
      <!-- PDF gösterimi -->
      <div v-else-if="fileType == 'pdf'" class="d-flex w-full justify-center">
        <iframe
          class="w-full"
          style="height: 70vh"
          :src="fileUrl"
          frameborder="0"
        ></iframe>
      </div>
      <!-- Diğer dosya tipleri -->
      <div v-else class="d-flex w-full justify-center items-center">
        <p>
          Dosya görüntülenemiyor. Yeni sekmede açmak için
          <a
            :href="fileUrl"
            target="_blank"
            style="color: blue; text-decoration: underline"
            >tıklayın</a
          >.
        </p>
      </div>
    </vs-popup>
    <vs-popup
      title="Gün İçi Aktif / Pasif Zaman Detayı"
      :active.sync="offlineDetailPopup"
      class="offline-detail-popup"
    >
      <div v-if="offlineDetailLoading" class="offline-detail-loading">
        Yükleniyor...
      </div>

      <div v-if="isOfflineDetailAdmin" class="offline-detail-admin-list">
        <div
          v-for="group in offlineDetailGroups"
          :key="group.email || group.discordUserId"
          class="offline-detail-person-card"
        >
          <div class="offline-detail-person-header">
            <div>
              <b>{{ group.personel }}</b>
              <span class="offline-detail-email">{{ group.email }}</span>
            </div>

            <div class="offline-detail-person-totals">
              <span>Aktif: {{ formatTime(group.totalActiveSeconds) }}</span>
              <span>Pasif: {{ formatTime(group.totalPassiveSeconds) }}</span>
              <span>Toplam: {{ formatTime(group.totalSeconds) }}</span>
            </div>
          </div>

          <DxDataGrid
            :data-source="group.rows"
            :show-borders="true"
            :remote-operations="false"
            :word-wrap-enabled="true"
            :column-auto-width="true"
            :allow-column-resizing="true"
          >
            <DxLoadPanel :enabled="true" :visible="offlineDetailLoading" />
            <DxPaging :page-size="50" />
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />

            <DxColumn
              data-field="Durum"
              caption="Durum"
              width="90"
              cell-template="offlineDurumCell"
            />
            <DxColumn data-field="BaslangicSaat" caption="Başlangıç" />
            <DxColumn data-field="BitisSaat" caption="Bitiş" />
            <DxColumn data-field="SureText" caption="Süre" />
            <DxColumn data-field="ChannelName" caption="Kanal / Kaynak" />
            <DxColumn data-field="ChannelType" caption="Tip" />
            <DxColumn data-field="Aciklama" caption="Açıklama" />

            <template #offlineDurumCell="{ data }">
              <span
                class="offline-detail-status"
                :class="
                  data.data.Durum === 'AKTIF'
                    ? 'offline-detail-status--active'
                    : 'offline-detail-status--passive'
                "
              >
                {{ data.data.Durum }}
              </span>
            </template>
          </DxDataGrid>
        </div>
      </div>

      <div v-else>
        <div class="offline-detail-header" v-if="offlineDetailSummary">
          <div>
            <b>Personel:</b> {{ offlineDetailSummary.personel }}
          </div>
          <div>
            <b>E-posta:</b> {{ offlineDetailSummary.email }}
          </div>
          <div>
            <b>Tarih:</b> {{ offlineDetailSummary.tarih }}
          </div>
        </div>

        <DxDataGrid
          :data-source="offlineDetailRows"
          :show-borders="true"
          :remote-operations="false"
          :word-wrap-enabled="true"
          :column-auto-width="true"
          :allow-column-resizing="true"
        >
          <DxLoadPanel :enabled="true" :visible="offlineDetailLoading" />
          <DxPaging :page-size="50" />
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />

          <DxColumn
            data-field="Durum"
            caption="Durum"
            width="90"
            cell-template="offlineDurumCell"
          />
          <DxColumn data-field="BaslangicSaat" caption="Başlangıç" />
          <DxColumn data-field="BitisSaat" caption="Bitiş" />
          <DxColumn data-field="SureText" caption="Süre" />
          <DxColumn data-field="ChannelName" caption="Kanal / Kaynak" />
          <DxColumn data-field="ChannelType" caption="Tip" />
          <DxColumn data-field="Aciklama" caption="Açıklama" />

          <template #offlineDurumCell="{ data }">
            <span
              class="offline-detail-status"
              :class="
                data.data.Durum === 'AKTIF'
                  ? 'offline-detail-status--active'
                  : 'offline-detail-status--passive'
              "
            >
              {{ data.data.Durum }}
            </span>
          </template>
        </DxDataGrid>
      </div>
    </vs-popup>
    <vs-popup
      title="Günlük Çalışma Detayı"
      :active.sync="workDetailPopup"
      class="offline-detail-popup"
    >
      <div v-if="workDetailLoading" class="offline-detail-loading">
        Yükleniyor...
      </div>

      <div v-if="isOfflineDetailAdmin" class="offline-detail-admin-list">
        <div
          v-for="group in workDetailGroups"
          :key="group.erpUserName || group.personel"
          class="offline-detail-person-card"
        >
          <div class="offline-detail-person-header">
            <div>
              <b>{{ group.personel }}</b>
              <span class="offline-detail-email">{{ group.erpUserName }}</span>
            </div>

            <div class="offline-detail-person-totals">
              <span>Personel: {{ formatHourValue(group.totalPersonelSaat) }}</span>
              <span>Revize: {{ formatHourValue(group.totalRevizeSaat) }}</span>
              <span>Masraf: {{ formatHourValue(group.totalMasrafSaat) }}</span>
            </div>
          </div>

          <DxDataGrid
            :data-source="group.rows"
            :show-borders="true"
            :remote-operations="false"
            :word-wrap-enabled="true"
            :column-auto-width="true"
            :allow-column-resizing="true"
          >
            <DxLoadPanel :enabled="true" :visible="workDetailLoading" />
            <DxPaging :page-size="50" />
            <DxFilterRow :visible="true" />
            <DxHeaderFilter :visible="true" />

            <DxColumn data-field="EVRAKNO" caption="Evrak No" />
            <DxColumn data-field="SAAT" caption="Saat" width="90" />
            <DxColumn data-field="CH_ADI" caption="Cari Adı" />
            <DxColumn data-field="SISTEM" caption="Sistem" />
            <DxColumn data-field="PROJE" caption="Proje" />
            <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
            <DxColumn data-field="CALISMA_TIPI" caption="Çalışma Tipi" />
            <DxColumn data-field="ISTYPE" caption="İş Tipi" />
            <DxColumn data-field="STATU" caption="Statü" />
            <DxColumn data-field="PERSONEL_SAAT" caption="Personel Saat" />
            <DxColumn data-field="REVIZE_SAAT" caption="Revize Saat" />
            <DxColumn data-field="MASRAF_SAAT" caption="Masraf Saat" />
            <DxColumn data-field="MASRAF_TUTAR" caption="Masraf Tutar" />
            <DxColumn data-field="MASRAF_ACIKLAMA" caption="Masraf Açıklama" />
          </DxDataGrid>
        </div>
      </div>

      <div v-else>
        <div class="offline-detail-header" v-if="workDetailSummary">
          <div>
            <b>Personel:</b> {{ workDetailSummary.personel }}
          </div>
          <div>
            <b>ERP User:</b> {{ workDetailSummary.erpUserName }}
          </div>
          <div>
            <b>Tarih:</b> {{ workDetailSummary.tarih }}
          </div>
        </div>

        <DxDataGrid
          :data-source="workDetailRows"
          :show-borders="true"
          :remote-operations="false"
          :word-wrap-enabled="true"
          :column-auto-width="true"
          :allow-column-resizing="true"
        >
          <DxLoadPanel :enabled="true" :visible="workDetailLoading" />
          <DxPaging :page-size="50" />
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />

          <DxColumn data-field="EVRAKNO" caption="Evrak No" />
          <DxColumn data-field="SAAT" caption="Saat" width="90" />
          <DxColumn data-field="CH_ADI" caption="Cari Adı" />
          <DxColumn data-field="SISTEM" caption="Sistem" />
          <DxColumn data-field="PROJE" caption="Proje" />
          <DxColumn data-field="ACIKLAMA" caption="Açıklama" />
          <DxColumn data-field="CALISMA_TIPI" caption="Çalışma Tipi" />
          <DxColumn data-field="ISTYPE" caption="İş Tipi" />
          <DxColumn data-field="STATU" caption="Statü" />
          <DxColumn data-field="PERSONEL_SAAT" caption="Personel Saat" />
            <DxColumn data-field="MASRAF_SAAT" caption="Masraf Saat" />
          <DxColumn data-field="MASRAF_TUTAR" caption="Masraf Tutar" />
          <DxColumn data-field="MASRAF_ACIKLAMA" caption="Masraf Açıklama" />
        </DxDataGrid>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxGroupItem,
  DxColumn,
  DxSummary,
  DxTotalItem,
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
  DxForm,
  DxPaging,
  DxScrolling,
  DxSorting,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import flatPickr from "vue-flatpickr-component";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import Datepicker from "vue2-datepicker";
import "vue-datepicker-ui/lib/vuedatepickerui.css";
import VueDatepickerUi from "vue-datepicker-ui";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { tr } from "vuejs-datepicker/src/locale";
import moment from "moment";
import { mapGetters } from "vuex";
import {
  DxValidator,
  DxRequiredRule,
  DxCompareRule,
  DxEmailRule,
  DxPatternRule,
  DxStringLengthRule,
  DxRangeRule,
  DxAsyncRule,
} from "devextreme-vue/validator";
import vSelect from "vue-select";
import draggable from "vuedraggable";
import PriceEditInput from "@/components/PriceEditInput.vue";
import { formatPriceEditDisplay, parsePriceEditValue } from "@/utils/priceEditFormat.js";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";

export default {
  props: ["url", "comp"],
  components: {
    PriceEditInput,
    draggable,
    moment,
    tr,
    DxCheckBox,
    DxGroupItem,
    flatPickr,
    DxPopup,
    DxLoadPanel,
    DxSorting,
    Datepicker: VueDatepickerUi,
    VueDatepickerUi,
    DxScrollView,
    DxForm,
    vSelect,
    Field,
    Item,
    DxSelectBox,
    DxTextArea,
    DxTextBox,
    DxButton,
    FormWizard,
    TabContent,
    DxDataGrid,
    DxDateBox,
    DateBox,
    notify,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxFormat,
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
    DxEditing,
    DxLookup,
    DxToolbar,
    DxItem,
    DxValidator,
    DxRequiredRule,
    DxCompareRule,
    DxEmailRule,
    DxPatternRule,
    DxStringLengthRule,
    DxRangeRule,
    DxAsyncRule,
  },
  data() {
    return {
      totalOfflineTime: 0,
      onlyTotalOfflineTime: 0,
      totalOnlineTime: 0,
      totalTime: 0,
      pasifZamanRequestId: 0,
      offlineDetailPopup: false,
      offlineDetailRows: [],
      offlineDetailGroups: [],
      offlineDetailSummary: null,
      offlineDetailLoading: false,
      workDetailPopup: false,
      workDetailRows: [],
      workDetailGroups: [],
      workDetailSummary: null,
      workDetailLoading: false,
      faturaPopup: false,
      routeList: [{ name: "Çalışma Listesi", path: "workList" }],
      asamaGoster: true,
      scale: 1, // Başlangıç ölçeği
      zoomCount: 0, // Yakınlaştırma sayacı
      filePath: null,
      fileIndex: 0,
      filteredImages: null,
      filterProject: {
        EVRAKNO: [],
        MUSTERIKODU_AD: [],
        PROJE_ADI: [],
        PROJE_SORUMLUSU: [],
        TALEP_EDEN_KISI: [],
        TARIH: "",
        PROJE_DURUMU: [],
        PROJE_ACIKLAMASI: "",
      },
      asamaFilter: {
        EVRAKNO: [],
        MUSTERIKODU_AD: [],
        PROJE_ADI: [],
        ASAMA_TANIMI: "",
        ASAMA_DURUMU: [],
        ATANAN_KISI: [],
        TAHMINI_SURE: [],
        ATAMA_TARIHI: "",
      },
      fileUrl: null,
      fileType: null,
      selectedFile: null,
      fileUploadPopUp: false,
      selectedTr: "",
      editedWork: [],
      editPopUp: false,
      highlightedWorkEvrakNo: null,
      selectedRowsData: [],
      listVisible: false,
      listPermissionsReady: false,
      projectRowInfo: [],
      porojectEvrak: [],
      rows: [],
      trNumList: [],
      addSelectedProject: null,
      subComponent: "selectProject",
      project: {
        customer: null,
        date: new Date(),
        name: null,
        description: null,
        priority: null,
        platform: null,
        plannedTime: 0,
        responsible: null,
        deadLine: new Date(),
        endDate: new Date(),
        startDate: new Date(),
        statu: null,
      },
      period: [
        { strong: "30", span: "Gün" },
        { strong: "3", span: "Ay" },
        { strong: "1", span: "Yıl" },
        { strong: "Tümü", span: "" },
      ],
      tr: tr.Turkish,
      hours: 9,
      selected: {
        user: "",
        customer: null,
        system: null,
        description: null,
        project: null,
        workHour: 0,
        date: new Date(),
        workType: "101",
        isHelp: "Proje",
        asama_durum: "",
        masrafTutar: 0,
        masrafAciklama: "",
      },
      selectedPeriod: null,
      customerOption: [],
      colorx: "#8652FF",
      colorx2: "#3EC9D6",
      pageSizes: [50, 100, 200, 500],
      selectedItemKeys: [],
      component: "main",
      uploadButton: false,
      activeButtonIndex: null,
      filteredAsamaRow: [],
      mailPopup: false,
      kriterShowErrors: false,
      gridHeight: 400,
    };
  },

  async created() {
    this.resetWorkListGrid();
    await this.$store.dispatch("d7kWorkListStore/fethWorkStatus");
    await this.listeYetkisi();
    this.listPermissionsReady = true;
  },
  methods: {
    resetWorkListGrid() {
      this.$store.commit("d7kWorkListStore/resetWorkList");
      this.selectedRowsData = [];
      this.$nextTick(() => {
        const grid = this.getWorkListGridInstance();
        if (grid) {
          grid.clearSelection();
          grid.refresh();
        }
      });
    },
    getSelectedWorkRows() {
      return this.selectedRowsData || [];
    },
    notifyNoWorkSelection() {
      this.$vs.notify({
        title: "Seçim Yapınız",
        text: "Seçili iş Bulunanamadı",
        iconPack: "feather",
        icon: "icon-alert-circle",
        color: "warning",
        position: "bottom-center",
      });
    },
    formatPriceEditDisplay,
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasMasrafTutarKriter(value) {
      const num = Number(value);
      return Number.isFinite(num) && num !== 0;
    },
    isMasrafOnlySave() {
      if (this.selected.isHelp === "Masraf") {
        return true;
      }
      const workHour = Number(this.selected.workHour);
      return (
        this.hasMasrafTutarKriter(this.selected.masrafTutar) &&
        (!Number.isFinite(workHour) || workHour === 0)
      );
    },
    isMasrafAciklamaRequired() {
      return this.hasMasrafTutarKriter(this.selected.masrafTutar);
    },
    isKaydetMasrafAciklamaMissing() {
      return (
        this.isMasrafAciklamaRequired() &&
        !this.hasTextKriter(this.selected.masrafAciklama)
      );
    },
    isKaydetKriterLabelError(field) {
      if (!this.kriterShowErrors) return false;

      if (field === "customer") {
        return !this.selected.customer;
      }
      if (field === "masrafTutar") {
        return !this.hasMasrafTutarKriter(this.selected.masrafTutar);
      }
      if (field === "masrafAciklama") {
        return this.isKaydetMasrafAciklamaMissing();
      }
      if (field === "system") {
        return !this.selected.system;
      }
      if (field === "description") {
        return !this.hasTextKriter(this.selected.description);
      }
      if (field === "project") {
        return (
          this.selected.isHelp === "Proje" && !this.selected.project
        );
      }
      if (field === "workHour") {
        const workHour = Number(this.selected.workHour);
        return !Number.isFinite(workHour) || workHour === 0;
      }
      if (field === "date") {
        return !this.selected.date;
      }
      if (field === "workType") {
        return !this.selected.workType;
      }
      return false;
    },
    validateSaveWorkKriterler() {
      this.kriterShowErrors = true;

      if (this.isKaydetMasrafAciklamaMissing()) {
        return {
          ok: false,
          message:
            "Masraf tutarı girildiğinde masraf açıklama alanı zorunludur.",
        };
      }

      if (this.isMasrafOnlySave()) {
        if (!this.selected.customer) {
          return { ok: false, message: "Müşteri seçimi zorunludur." };
        }
        if (!this.hasMasrafTutarKriter(this.selected.masrafTutar)) {
          return { ok: false, message: "Masraf tutarı zorunludur." };
        }
        return { ok: true };
      }

      if (!this.selected.customer) {
        return { ok: false, message: "Müşteri seçimi zorunludur." };
      }
      if (!this.selected.system) {
        return { ok: false, message: "D7K Sistemi seçimi zorunludur." };
      }
      if (!this.hasTextKriter(this.selected.description)) {
        return {
          ok: false,
          message: "Müşteri için açıklama alanı zorunludur.",
        };
      }
      if (this.selected.isHelp === "Proje" && !this.selected.project) {
        return { ok: false, message: "Proje seçimi zorunludur." };
      }
      const workHour = Number(this.selected.workHour);
      if (!Number.isFinite(workHour) || workHour === 0) {
        return { ok: false, message: "Çalışma saati zorunludur." };
      }
      if (!this.selected.date) {
        return { ok: false, message: "Tarih seçimi zorunludur." };
      }
      if (!this.selected.workType) {
        return { ok: false, message: "Çalışma tipi seçimi zorunludur." };
      }

      return { ok: true };
    },
    clearKriter(field, target = "add") {
      if (field === "masrafTutar") {
        if (target === "edit" && this.editedWork[0]) {
          this.editedWork[0].MASRAF_TUTAR = 0;
          if (this.$refs.masrafTutarEdit && this.$refs.masrafTutarEdit.reset) {
            this.$refs.masrafTutarEdit.reset();
          }
        } else {
          this.selected.masrafTutar = 0;
          if (this.$refs.masrafTutarAdd && this.$refs.masrafTutarAdd.reset) {
            this.$refs.masrafTutarAdd.reset();
          }
        }
        return;
      }
      if (field === "masrafAciklama") {
        if (target === "edit" && this.editedWork[0]) {
          this.editedWork[0].MASRAF_ACIKLAMA = "";
        } else {
          this.selected.masrafAciklama = "";
        }
      }
    },
    changeTarih(params) {
      this.selected.date = new Date(
        this.selected.date.setDate(
          this.selected.date.getDate() + (params === "artır" ? 1 : -1)
        )
      );
    },
    kalanCalismaSuresi(cevrimdisiZaman, calismaGirilenSaat) {
      const [saat, dakika] = cevrimdisiZaman
        .split("s ")
        .map((v) => parseInt(v)) || [0, 0];
      const cevrimdisiToplamDakika = saat * 60 + dakika;
      const kalanDakika =
        this.hours * 60 -
        (cevrimdisiToplamDakika + calismaGirilenSaat * 60);

      const kalanSaat = Math.floor(kalanDakika / 60);
      const kalanDakikaSon = kalanDakika % 60;

      return `${kalanSaat}s ${kalanDakikaSon}dk`;
    },
    formatTime(seconds) {
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      return `${h}s ${m}dk`;
    },
    formatHourValue(value) {
      const hour = Number(value) || 0;
      return `${hour}s`;
    },
    loadPasifZaman(date) {
      if (!date || !this.myUser || !this.myUser.email) return;

      this.pasifZamanRequestId += 1;
      const currentRequestId = this.pasifZamanRequestId;

      this.$store
        .dispatch("d7kWorkListStore/fetchPasifZaman", {
          email: this.myUser.email,
          tarih: date,
        })
        .then((response) => {
          if (currentRequestId !== this.pasifZamanRequestId) return;

          this.totalOfflineTime = Number(response.totalOfflineTime) || 0;
          this.onlyTotalOfflineTime =
            Number(response.onlyTotalOfflineTime) || 0;
          this.totalOnlineTime = Number(response.totalOnlineTime) || 0;
          this.totalTime = Number(response.totalTime) || 0;
        });
    },
    openOfflineDetail() {
      this.offlineDetailPopup = true;
      this.listeYetkisi().then(() => {
        this.loadOfflineDetail();
      });
    },
    openWorkDetail() {
      this.workDetailPopup = true;
      this.listeYetkisi().then(() => {
        this.loadWorkDetail();
      });
    },
    hasUserEmailInSettingValue(value, email) {
      if (!value || !email) return false;

      const normalizedEmail = String(email).trim().toLowerCase();
      const matchesEmail = (item) =>
        String(item).trim().toLowerCase() === normalizedEmail;

      if (typeof value === "string") {
        const trimmed = value.trim();
        if (matchesEmail(trimmed)) return true;

        if (trimmed.charAt(0) === "[") {
          try {
            const parsed = JSON.parse(trimmed);
            if (Array.isArray(parsed)) {
              return parsed.some(matchesEmail);
            }
          } catch (e) {
            // JSON parse edilemezse metin olarak devam et
          }
        }

        return trimmed
          .split(/[,;]/)
          .map((item) => item.trim())
          .some(matchesEmail);
      }

      if (Array.isArray(value)) {
        return value.some(matchesEmail);
      }

      return matchesEmail(value);
    },
    shouldFetchAllOfflineUsers() {
      if (this.listVisible) return true;

      const user =
        this.myUser || JSON.parse(localStorage.getItem("UserData") || "null");
      if (!user) return false;

      if (user.isAdmin == true) return true;

      return false;
    },
    groupOfflineDetailRows(rows) {
      const map = {};

      rows.forEach((row) => {
        const key = row.Email || row.DiscordUserId || row.Personel || "UNKNOWN";

        if (!map[key]) {
          map[key] = {
            personel: row.Personel || "",
            email: row.Email || "",
            discordUserId: row.DiscordUserId || "",
            rows: [],
            totalActiveSeconds: 0,
            totalPassiveSeconds: 0,
            totalSeconds: 0,
          };
        }

        map[key].rows.push(row);

        const seconds = Number(row.SureSn) || 0;

        if (row.Durum === "AKTIF") {
          map[key].totalActiveSeconds += seconds;
        } else {
          map[key].totalPassiveSeconds += seconds;
        }

        map[key].totalSeconds += seconds;
      });

      return Object.values(map).sort((a, b) =>
        String(a.personel).localeCompare(String(b.personel), "tr")
      );
    },
    groupWorkDetailRows(rows) {
      const map = {};

      rows.forEach((row) => {
        const key = row.OLUSTURAN || row.Personel || "UNKNOWN";

        if (!map[key]) {
          map[key] = {
            personel: row.Personel || row.OLUSTURAN || "",
            erpUserName: row.OLUSTURAN || "",
            rows: [],
            totalPersonelSaat: 0,
            totalRevizeSaat: 0,
            totalMasrafSaat: 0,
          };
        }

        map[key].rows.push(row);
        map[key].totalPersonelSaat += Number(row.PERSONEL_SAAT) || 0;
        map[key].totalRevizeSaat += Number(row.REVIZE_SAAT) || 0;
        map[key].totalMasrafSaat += Number(row.MASRAF_SAAT) || 0;
      });

      return Object.values(map).sort((a, b) =>
        String(a.personel).localeCompare(String(b.personel), "tr")
      );
    },
    loadOfflineDetail() {
      if (!this.selected.date) {
        this.offlineDetailRows = [];
        this.offlineDetailGroups = [];
        this.offlineDetailSummary = null;
        return;
      }

      if (!this.shouldFetchAllOfflineUsers() && (!this.myUser || !this.myUser.email)) {
        this.offlineDetailRows = [];
        this.offlineDetailGroups = [];
        this.offlineDetailSummary = null;
        return;
      }

      const fetchAllUsers = this.shouldFetchAllOfflineUsers();

      this.offlineDetailLoading = true;

      this.$store
        .dispatch("d7kWorkListStore/fetchPasifZamanDetay", {
          email: fetchAllUsers ? "" : this.myUser.email,
          tarih: this.selected.date,
          allUsers: fetchAllUsers,
        })
        .then((response) => {
          const rows = Array.isArray(response)
            ? response
            : response.data || response.rows || [];

          this.offlineDetailRows = rows;
          this.offlineDetailGroups = this.groupOfflineDetailRows(rows);

          if (!fetchAllUsers) {
            if (rows.length > 0) {
              this.offlineDetailSummary = {
                personel: rows[0].Personel,
                email: rows[0].Email,
                tarih: moment(rows[0].Tarih).format("DD.MM.YYYY"),
              };
            } else {
              this.offlineDetailSummary = {
                personel: "",
                email: this.myUser.email,
                tarih: moment(this.selected.date).format("DD.MM.YYYY"),
              };
            }
          } else {
            this.offlineDetailSummary = null;
          }
        })
        .catch(() => {
          this.offlineDetailRows = [];
          this.offlineDetailGroups = [];
          this.offlineDetailSummary = null;

          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Çevrimdışı zaman detayı alınamadı.",
            position: "top-center",
          });
        })
        .finally(() => {
          this.offlineDetailLoading = false;
        });
    },
    loadWorkDetail() {
      if (!this.selected.date) {
        this.workDetailRows = [];
        this.workDetailGroups = [];
        this.workDetailSummary = null;
        return;
      }

      if (
        !this.shouldFetchAllOfflineUsers() &&
        (!this.myUser || !this.myUser.erpUserName)
      ) {
        this.workDetailRows = [];
        this.workDetailGroups = [];
        this.workDetailSummary = null;
        return;
      }

      const fetchAllUsers = this.shouldFetchAllOfflineUsers();

      this.workDetailLoading = true;
      const kriterler = {
        queryKey: "GirilenCalismaDetayGetir",
        metin1: moment(this.selected.date).format("YYYY-MM-DD"),
        metin2: fetchAllUsers
          ? "ALL_USERS_TOKEN"
          : this.myUser.erpUserName,
      };

      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          const rows =
            response &&
            response.data &&
            response.data.data &&
            response.data.data.dataJson
              ? JSON.parse(response.data.data.dataJson)
              : [];

          this.workDetailRows = Array.isArray(rows) ? rows : [];
          this.workDetailGroups = this.groupWorkDetailRows(this.workDetailRows);

          if (!fetchAllUsers) {
            if (this.workDetailRows.length > 0) {
              this.workDetailSummary = {
                personel:
                  this.workDetailRows[0].Personel ||
                  this.workDetailRows[0].OLUSTURAN ||
                  "",
                erpUserName:
                  this.workDetailRows[0].OLUSTURAN || this.myUser.erpUserName,
                tarih: moment(
                  this.workDetailRows[0].TARIH || this.selected.date
                ).format("DD.MM.YYYY"),
              };
            } else {
              this.workDetailSummary = {
                personel: "",
                erpUserName: this.myUser.erpUserName,
                tarih: moment(this.selected.date).format("DD.MM.YYYY"),
              };
            }
          } else {
            this.workDetailSummary = null;
          }
        })
        .catch(() => {
          this.workDetailRows = [];
          this.workDetailGroups = [];
          this.workDetailSummary = null;
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Çalışma detayı alınamadı.",
            position: "top-center",
          });
        })
        .finally(() => {
          this.workDetailLoading = false;
        });
    },
    testMail(evrakNo) {
      this.$vs.loading();

      this.$store
        .dispatch("d7kWorkListStore/sendMail", { evrakNo: evrakNo, kontrol: 1 })
        .then((res) => {
          this.$store.dispatch("d7kWorkListStore/fetchAllFatura");
          this.$vs.notify(res);
          console.log("res", res);
          this.$vs.loading.close();
        })
        .catch((err) => {
          this.$vs.notify(err);
          console.log("error", err);
          this.$vs.loading.close();
        });
    },
    sendMail(evrakNo) {
      this.$vs.loading();

      this.$store
        .dispatch("d7kWorkListStore/sendMail", { evrakNo: evrakNo, kontrol: 0 })
        .then((res) => {
          this.$store.dispatch("d7kWorkListStore/fetchAllFatura");
          this.$vs.notify(res);
          console.log("res", res);
          this.$vs.loading.close();
        })
        .catch((err) => {
          this.$vs.notify(err);
          console.log("error", err);
          this.$vs.loading.close();
        });
    },
    openMail() {
      this.mailPopup = true;
      this.$store.dispatch("d7kWorkListStore/fetchAllFatura");
    },
    addFatura(evrakNo) {
      const selectedRows = this.getSelectedWorkRows();
      if (!selectedRows.length) {
        this.notifyNoWorkSelection();
        return;
      }
      this.$store
        .dispatch("d7kWorkListStore/addFatura", {
          evrakNo: evrakNo,
          satirlar: selectedRows,
        })
        .then((res) => {
          this.$store.dispatch("d7kWorkListStore/fetchAllFatura");
          this.$vs.notify(res);
        })
        .catch((err) => {
          this.$vs.notify(err);
        });
    },
    getDocs(asama) {
      if (
        Object.prototype.hasOwnProperty.call(this.asamaListDoc, asama.EVRAKNO)
      ) {
        return (
          this.asamaListDoc[asama.EVRAKNO].filter((doc) => {
            return doc.OR_TRNUM == asama.TRNUM;
          }) || []
        );
      } else {
        return [];
      }
    },
    openFatura() {
      this.faturaPopup = true;
      this.$store.dispatch("d7kWorkListStore/fetchAllFatura");
    },
    changeAsamaDurumInLıst(asama, event) {
      this.$store
        .dispatch("d7kWorkListStore/asamaUpdateList", {
          asama: asama,
          durum: event.target.value,
        })
        .then((res) => {
          this.$vs.notify(res);
        });
    },
    resetAddWork() {
      this.selected.user = "";
      this.selected.customer = null;
      this.selected.system = null;
      this.selected.description = null;
      this.selected.project = null;
      this.selected.workHour = 0;
      this.selected.date = new Date();
      this.selected.workType = "101";
      this.selected.isHelp = "Proje";
      this.selected.asama_durum = "";
      this.selected.masrafTutar = 0;
      this.selected.masrafAciklama = "";
    },
    addWork(asama) {
      // this.component = 'add'
      this.routeList.push({ name: "Çalışma Ekle", path: "addWork" });
      this.selected.asama_durum = asama.ASAMA_DURUMU;
      this.$store.commit("d7kWorkListStore/addProject", {
        ARTNO: asama.EVRAKNO + "" + asama.TRNUM,
        PROJE_ADI_ASAMA_TANIMI: asama.PROJE_ADI + " / " + asama.ASAMA_TANIMI,
      });
      this.$nextTick(() => {
        this.selected.project = {
          ARTNO: asama.EVRAKNO + "" + asama.TRNUM,
          PROJE_ADI_ASAMA_TANIMI: asama.PROJE_ADI + " / " + asama.ASAMA_TANIMI,
        };
      });
    },

    onDragEnd(event) {},
    resetStatu() {
      this.$store.commit("d7kWorkListStore/resetSelectedStatu");
    },
    canISeeDrag() {
      if (this.listVisible || this.asamaUser == this.myUser.erpUserName) {
        const allowedStatuses = ["PLANLANDI", "BASLADI", "TEST EDILIYOR"];
        const selectedStatuses = this.selectedStatu.map((status) =>
          status.trim()
        );

        // Tüm allowedStatuses'in seçildiğinden emin olun
        const isValid =
          allowedStatuses.every((status) =>
            selectedStatuses.includes(status)
          ) && selectedStatuses.length === allowedStatuses.length;

        return isValid;
      } else {
        return false;
      }
    },
    dragVisible() {
      if (
        this.asamaFilter.EVRAKNO.length == 0 &&
        this.asamaFilter.MUSTERIKODU_AD.length == 0 &&
        this.asamaFilter.PROJE_ADI.length == 0 &&
        this.asamaFilter.ASAMA_TANIMI.length == 0 &&
        this.asamaFilter.ASAMA_DURUMU.length == 0 &&
        this.asamaFilter.ATANAN_KISI.length == 0 &&
        this.asamaFilter.TAHMINI_SURE.length == 0 &&
        this.asamaFilter.ATAMA_TARIHI == ""
      ) {
        return true;
      } else {
        return false;
      }
    },
    handleZoom() {
      if (this.zoomCount < 2) {
        this.scale += 0.5; // Yakınlaştırmayı artır
        this.zoomCount++;
      } else {
        this.scale = 1; // Orijinal boyuta dön
        this.zoomCount = 0;
      }
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png";
    },
    surfImage(proccess) {
      if (proccess == "next") {
        const currentUrl = this.filePath || this.fileUrl;
        this.fileIndex = this.filteredImages.findIndex((item) => {
          const itemUrl =
            item.FULLFILENAME ||
            item.reftexT04 ||
            item.refTEXT04 ||
            item.url ||
            item.filePath ||
            "";
          return itemUrl.trim() === currentUrl.trim();
        });
        if (
          this.fileIndex < this.filteredImages.length - 1 &&
          this.fileIndex >= 0
        ) {
          this.fileIndex += 1;
          const veri = this.filteredImages[this.fileIndex];
          if (veri) {
            this.openFileUpload(veri);
          }
        }
      } else {
        this.fileIndex = this.fileIndex - 1;
        if (this.fileIndex >= 0) {
          const veri = this.filteredImages[this.fileIndex];
          if (veri) {
            this.openFileUpload(veri);
          }
        }
      }
    },
    processForList(statu) {},
    clearAllFilter() {
      this.filterProject.EVRAKNO = [];
      this.filterProject.MUSTERIKODU_AD = [];
      this.filterProject.PROJE_ADI = [];
      this.filterProject.PROJE_SORUMLUSU = [];
      this.filterProject.TALEP_EDEN_KISI = [];
      this.filterProject.TARIH = "";
      this.filterProject.PROJE_ACIKLAMASI = "";
      this.asamaFilter.EVRAKNO = [];
      this.asamaFilter.MUSTERIKODU_AD = [];
      this.asamaFilter.PROJE_ADI = [];
      this.asamaFilter.ASAMA_TANIMI = "";
      this.asamaFilter.ASAMA_DURUMU = [];
      this.asamaFilter.ATANAN_KISI = [];
      this.asamaFilter.TAHMINI_SURE = [];
      this.asamaFilter.ATAMA_TARIHI = "";
    },
    async adminProccess(buton) {
      const selectedRows = this.getSelectedWorkRows();
      if (!selectedRows.length) {
        this.notifyNoWorkSelection();
        return;
      }

      const evrakNoDizisi = selectedRows.map((item) => item.EVRAKNO);
      if (buton == "Fatura") {
        this.$store
          .dispatch("d7kWorkListStore/updateFatura", selectedRows)
          .then((res) => {
            this.$vs.notify(res);
          })
          .catch((e) => {
            this.$vs.notify(e);
          });
      } else if (buton == "Ödeme") {
        this.$store
          .dispatch("d7kWorkListStore/updateOdeme", evrakNoDizisi)
          .then((res) => {
            this.$vs.notify(res);
          })
          .catch((e) => {
            this.$vs.notify(e);
          });
      } else if (buton == "Mail") {
        th;
      }
    },
    async adminStatuUpload(statu) {
      const selectedRows = this.getSelectedWorkRows();
      if (!selectedRows.length) {
        this.notifyNoWorkSelection();
        return;
      }

      const evrakNoDizisi = selectedRows.map((item) => item.EVRAKNO);
      this.$store
        .dispatch("d7kWorkListStore/adminStatuUpload", {
          evrakList: evrakNoDizisi,
          statu: statu.KOD,
        })
        .then((res) => {
          selectedRows.forEach((item1) => {
            const item2 = res.data.find(
              (item) => item.EVRAKNO === item1.EVRAKNO
            );
            if (item2) {
              Object.assign(item1, item2);
            }
          });
          this.$vs.notify(res.success);
        });
    },
    async refreshList() {
      if (this.asamaGoster) {
        await this.$store.dispatch("d7kWorkListStore/fetchAllAsamaList");
      } else {
        await this.$store.dispatch("d7kWorkListStore/fetchAllProjectList");
      }
    },
    async saveEditedWork() {
      if (this.$refs.masrafTutarEdit) {
        this.editedWork[0].MASRAF_TUTAR = this.$refs.masrafTutarEdit.commit();
      } else {
        this.editedWork[0].MASRAF_TUTAR = parsePriceEditValue(
          this.editedWork[0].MASRAF_TUTAR
        );
      }
      this.editedWork[0].BASTARIH = moment(this.editedWork[0].BASTARIH).format(
        "DD/MM/YYYY"
      );

      this.$store
        .dispatch("d7kWorkListStore/editWork", this.editedWork[0])
        .then((res) => {
          this.$vs.notify(res);
        })
        .catch(async (e) => {
          this.$vs.notify(e);
        });

      this.editPopUp = false;
    },
    onWorkListContextMenu(e) {
      if (!e.row || e.row.rowType !== "data") return;

      const rowData = e.row.data;
      this.highlightedWorkEvrakNo = rowData.EVRAKNO;

      const items = [];
      const canEdit = this.isAdmin || this.canAddWork;

      if (canEdit) {
        items.push({
          text: "Düzenle",
          onItemClick: () => {
            this.openEdit(rowData.EVRAKNO, rowData);
          },
        });
      }

      if (this.isAdmin) {
        items.push({
          text: "Sil",
          onItemClick: () => {
            this.deleteWorkApi(rowData.EVRAKNO);
          },
        });
      }

      if (items.length) {
        e.items = items;
      }
    },
    getWorkListGridInstance() {
      const gridRef = this.$refs.workListDataGrid;
      if (!gridRef) return null;
      if (Array.isArray(gridRef)) {
        return gridRef[0] && gridRef[0].instance ? gridRef[0].instance : null;
      }
      return gridRef.instance || null;
    },
    getClassForStatus(status) {
      status = status.trim();
      switch (status) {
        case "BASLADI":
          return "started-class";
        case "PLANLANDI":
          return "planned-class";
        case "TAMAMLANDI":
          return "completed-class"; // Hafif tatlı yeşil
        case "IPTAL EDILDI":
          return "cancelled-class"; // Hafif tatlı kırmızı
        case "ERTELENDI":
          return "postponed-class"; // Hafif tatlı sarı
        case "TEKLİF":
          return "offer-class"; // Tatlı gri
        case "TEST EDILIYOR":
          return "tested-class";
        default:
          return ""; // Diğer durumlar için sınıf eklenmez
      }
    },
    async handlePaste(index, event) {
      const clipboardItems = await navigator.clipboard.read(); // Panodaki öğeleri al
      for (const item of clipboardItems) {
        for (const type of item.types) {
          if (type.startsWith("image/")) {
            const blob = await item.getType(type);

            // Blob'u bir File nesnesine dönüştür
            const file = new File([blob], "clipboard-image.png", { type });

            // File input'a ekle
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(file);
            const refName = "uploadInput" + index;
            const fileInput = this.$refs[refName];
            fileInput[0].files = dataTransfer.files;

            // @change eventini tetikle
            const changeEvent = new Event("change", { bubbles: true });
            fileInput[0].dispatchEvent(changeEvent);

            break;
          }
        }
      }
    },
    async deleteFile(filePath, trnum, orTrnum) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Dosya Silme`,
        text: "Dosya silinecek devam edilsin mi?",
        acceptText: "Sil",
        cancelText: "İptal",
        accept: async () => {
          await this.$store.dispatch("d7kWorkListStore/deleteSelectedDoc", {
            ID: trnum,
          });
          // fileUploadStore/deleteFile çağrısı kaldırıldı - diğer silme API'si çalışıyor
          await this.$store.dispatch(
            "d7kWorkListStore/fetchDokumanProject",
            this.projectRowInfo[0].EVRAKNO
          );
        },
      });
    },
    triggerFileInput(trnum) {
      const refName = "uploadInput" + trnum;
      const fileInput = this.$refs[refName];
      if (fileInput) {
        fileInput[0].click(); // Eğer $refs birden fazla element döndürüyorsa [0] ile erişin
      }
    },
    onFileChange(event) {
      const file = event.target.files[0]; // İlk seçilen dosyayı alır
      if (file) {
        this.selectedFile = file;
      }
      event.target.value = "";
    },
    async openFileUpload(docs, asama = []) {
      // docs objesinden direkt URL'yi al (API'den gelen reftexT04 veya transform edilmiş FULLFILENAME)
      const fileUrl =
        docs.FULLFILENAME ||
        docs.reftexT04 ||
        docs.refTEXT04 ||
        docs.url ||
        docs.filePath;

      console.log("openFileUpload - docs:", docs);
      console.log("openFileUpload - fileUrl:", fileUrl);

      if (!fileUrl) {
        console.error("Dosya URL'si bulunamadı:", docs);
        this.$vs.notify({
          title: "Hata",
          text: "Dosya URL'si bulunamadı!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      // Dosya tipini belirle
      const fileExtension = fileUrl
        .substring(fileUrl.lastIndexOf(".") + 1)
        .toLowerCase()
        .trim();

      this.fileUrl = fileUrl;
      this.filePath = fileUrl;

      console.log("openFileUpload - fileExtension:", fileExtension);
      console.log(
        "openFileUpload - fileType will be set to:",
        ["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(fileExtension)
          ? "image"
          : fileExtension === "pdf"
          ? "pdf"
          : "other"
      );

      // Birden fazla resim varsa filtrele (asama listesi için)
      if (asama.EVRAKNO) {
        const dokumanlar = this.asamaListDoc[asama.EVRAKNO].filter((doc) => {
          return doc.OR_TRNUM == asama.TRNUM;
        });
        const imageExtensions = [
          ".png",
          ".jpg",
          ".jpeg",
          ".gif",
          ".bmp",
          ".webp",
        ];
        this.filteredImages = dokumanlar.filter((item) => {
          const itemUrl =
            item.FULLFILENAME ||
            item.reftexT04 ||
            item.refTEXT04 ||
            item.url ||
            item.filePath ||
            "";
          return imageExtensions.some((ext) =>
            itemUrl.trim().toLowerCase().endsWith(ext)
          );
        });
      } else if (this.projectRowInfo[0]) {
        const dokumanlar = this.dokumanlar[
          this.projectRowInfo[0].EVRAKNO
        ].filter((doc) => {
          return doc.OR_TRNUM == docs.OR_TRNUM;
        });
        const imageExtensions = [
          ".png",
          ".jpg",
          ".jpeg",
          ".gif",
          ".bmp",
          ".webp",
        ];
        this.filteredImages = dokumanlar.filter((item) => {
          const itemUrl =
            item.FULLFILENAME ||
            item.reftexT04 ||
            item.refTEXT04 ||
            item.url ||
            item.filePath ||
            "";
          return imageExtensions.some((ext) =>
            itemUrl.trim().toLowerCase().endsWith(ext)
          );
        });
      }

      // Dosya tipine göre işlem yap
      if (
        ["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(fileExtension)
      ) {
        this.fileType = "image";
        this.fileUploadPopUp = true;
      } else if (fileExtension === "pdf") {
        this.fileType = "pdf";
        this.fileUploadPopUp = true;
      } else {
        this.fileType = "other";
        window.open(this.fileUrl, "_blank");
      }
    },
    async handleFileChange(event, index) {
      if (event.target.files.length > 0) {
        const file = event.target.files[0];
        if (!file) return;

        this.uploadButton = true;
        this.$vs.loading({
          background: this.backgroundLoading,
          color: this.colorLoading,
          container: "#uploadButton",
          scale: 0.45,
        });

        try {
          // Klasör ve dosya adı belirleme
          const folderPath = "ProjeDokumanlari"; // Proje dokümanları klasörü
          const fileName = `${
            this.projectRowInfo[0].EVRAKNO
          }_${index}_${Date.now()}`;

          // FormData ile API'ye gönder
          const formData = new FormData();
          formData.append("file", file);
          formData.append("folderPath", folderPath);
          formData.append("fileName", fileName);

          // v2/image/UploadImageOther API'sini kullan
          const response = await this.$http.post(
            "v2/image/UploadImageOther",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );

          event.target.value = "";
          this.uploadButton = false;
          this.$vs.loading.close("#uploadButton > .con-vs-loading");

          // Response'dan gelen URL'yi kullanarak doküman ekle
          const dokumanData = {
            filePath: response.data.url,
            url: response.data.url,
          };

          await this.$store
            .dispatch("d7kWorkListStore/addDokumanProject", {
              TRNUM: index,
              EVRAKNO: this.projectRowInfo[0].EVRAKNO,
              DOKUMAN: dokumanData,
            })
            .then((res) => {
              this.$store.commit("d7kWorkListStore/setDokumanlar", {
                TRNUM: index,
                EVRAKNO: this.projectRowInfo[0].EVRAKNO,
                DOKUMAN: res,
                ID: res.data.id,
              });
              this.$vs.notify({
                title: "Başarılı",
                text: "Dosya başarıyla yüklendi.",
                color: "success",
                position: "top-center",
              });
            })
            .catch((e) => {
              this.$vs.notify(e);
            });

          this.$store.dispatch(
            "d7kWorkListStore/fetchDokumanProject",
            this.projectRowInfo[0].EVRAKNO
          );
        } catch (error) {
          this.uploadButton = false;
          this.$vs.loading.close("#uploadButton > .con-vs-loading");
          console.error("Upload failed:", error);
          this.$vs.notify({
            title: "Hata",
            text: "Dosya yükleme başarısız!",
            color: "danger",
            position: "top-center",
          });
        }
      }
    },
    async openEdit(evrakNo, rowData) {
      const source =
        rowData || this.workList.find((rows) => rows.EVRAKNO === evrakNo);
      if (!source) {
        this.$vs.notify({
          color: "warning",
          title: "Kayıt bulunamadı",
          text: "Düzenlenecek çalışma kaydı bulunamadı.",
          position: "top-center",
        });
        return;
      }

      this.editedWork = [this.prepareEditWorkRow(source)];
      this.highlightedWorkEvrakNo = evrakNo;
      if (!this.editedWork[0].OLUSTURAN) {
        const olusturanRaw = this.normalizeLookupValue(
          source.OLUSTURAN ||
            source.OLUSTURAN_KOD ||
            source.ERPUSER ||
            source.erpUserName
        );
        if (olusturanRaw) {
          this.editedWork[0].OLUSTURAN = olusturanRaw;
        }
      }

      if (
        this.editedWork[0].ISTYPE === "Proje" &&
        this.editedWork[0].PROJE
      ) {
        this.$store.commit("d7kWorkListStore/addProject", {
          ARTNO: this.editedWork[0].PROJE,
          PROJE_ADI_ASAMA_TANIMI:
            this.editedWork[0].PROJE_ADI +
            " / " +
            this.editedWork[0].ASAMA_TANIMI,
        });
      }
      this.editPopUp = true;
    },
    deleteWorkApi(evrak) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Çalışma Silme`,
        text: "Çalışma silinecek devam edilsin mi?",
        acceptText: "Sil",
        cancelText: "İptal",
        accept: async () => {
          this.$store
            .dispatch("d7kWorkListStore/deleteWork", evrak)
            .then((res) => {
              this.$vs.notify(res);
              this.$store.dispatch("d7kWorkListStore/fetchWorkList");
            })
            .catch((e) => {
              this.$vs.notify(e);
            });
        },
      });
    },
    prepareEditWorkRow(item) {
      const row = {};
      Object.keys(item).forEach((key) => {
        const val = item[key];
        row[key] = typeof val === "string" ? val.trim() : val;
      });

      row.CALISMA_TIPI = String(
        row.CALISMA_TIPI_KOD || row.CALISMA_TIPI || ""
      ).trim();
      row.ISTYPE = String(row.ISTYPE || "Proje").trim();
      row.SISTEM = String(row.SISTEM || "").trim();
      row.CH_KODU = String(row.CH_KODU || "").trim();
      row.OLUSTURAN = this.resolveOlusturanKod(
        row.OLUSTURAN || row.OLUSTURAN_KOD || row.ERPUSER || row.erpUserName
      );
      row.PROJE = String(row.PROJE || "").trim();
      row.MASRAF_TUTAR = parsePriceEditValue(row.MASRAF_TUTAR);
      row.MASRAF_ACIKLAMA = row.MASRAF_ACIKLAMA || "";
      row.ACIKLAMA = row.ACIKLAMA || "";
      row.BASTARIH = this.parseEditWorkDate(row.BASTARIH);
      return row;
    },
    parseEditWorkDate(value) {
      if (!value) return new Date();
      if (value instanceof Date && !isNaN(value.getTime())) return value;

      const formats = [
        "DD/MM/YYYY",
        "DD.MM.YYYY",
        "YYYY-MM-DD",
        "YYYY/MM/DD",
      ];
      const parsed = moment(value, formats, true);
      if (parsed.isValid()) return parsed.toDate();

      const fallback = moment(value);
      return fallback.isValid() ? fallback.toDate() : new Date();
    },
    getStatuDisplayValue(rowData) {
      if (!rowData || rowData.STATU == null) return "";
      return String(rowData.STATU).trim();
    },
    getOlusturanGridDisplayValue(rowData) {
      if (!rowData) return "";
      return this.getOlusturanDisplayText(
        rowData.OLUSTURAN ||
          rowData.OLUSTURAN_KOD ||
          rowData.ERPUSER ||
          rowData.erpUserName
      );
    },
    getCalismaTipiDisplayValue(rowData) {
      if (!rowData) return "";
      const kod = this.normalizeLookupValue(
        rowData.CALISMA_TIPI_KOD || rowData.CALISMA_TIPI
      );
      if (!kod) return "";
      const item = (this.workType || []).find(
        (w) => this.normalizeLookupValue(w.KOD) === kod
      );
      return item ? item.AD : kod;
    },
    getFaturaDisplayValue(rowData) {
      if (!rowData) return "";
      return Number(rowData.YANSITILDIMI) === 1
        ? "Faturalandı"
        : "Faturalanmadı";
    },
    getSystemDisplayValue(rowData) {
      const kod = this.normalizeLookupValue(rowData && rowData.SISTEM);
      if (!kod) return "";
      const item = this.systemList.find(
        (s) => this.normalizeLookupValue(s.KOD) === kod
      );
      return item ? item.AD : kod;
    },
    normalizeLookupValue(value) {
      return String(value == null ? "" : value).trim();
    },
    normalizeLookupKey(value) {
      return this.normalizeLookupValue(value).toUpperCase();
    },
    getErpUserKod(item) {
      if (!item) return "";
      return this.normalizeLookupValue(
        item.KOD ||
          item.kod ||
          item.Kod ||
          item.ERPUSER ||
          item.erpUserName ||
          item.USERNAME ||
          item.username
      );
    },
    getErpUserAd(item) {
      if (!item) return "";
      return this.normalizeLookupValue(
        item.AD || item.ad || item.Ad || item.NAME || item.name
      );
    },
    getErpUserSelectValue(item) {
      return this.getErpUserKod(item) || this.getErpUserAd(item);
    },
    findErpUserMatch(value) {
      const list = this.erpUserList || [];
      const key = this.normalizeLookupKey(value);
      if (!key) return null;

      return (
        list.find((item) => this.normalizeLookupKey(this.getErpUserKod(item)) === key) ||
        list.find((item) => this.normalizeLookupKey(this.getErpUserAd(item)) === key) ||
        null
      );
    },
    resolveOlusturanKod(value) {
      const raw = this.normalizeLookupValue(value);
      if (!raw) return "";

      const match = this.findErpUserMatch(raw);
      if (match) {
        const kod = this.getErpUserSelectValue(match);
        return kod || raw;
      }
      return raw;
    },
    erpUserHasKod(value) {
      return !!this.findErpUserMatch(value);
    },
    getOlusturanDisplayText(value) {
      const raw = this.normalizeLookupValue(value);
      if (!raw) return "";

      const match = this.findErpUserMatch(raw);
      if (match) return this.getErpUserOptionText(match);

      return raw;
    },
    getErpUserOptionText(item) {
      const kod = this.getErpUserKod(item);
      const ad = this.getErpUserAd(item);
      if (kod && ad && kod.toUpperCase() !== ad.toUpperCase()) {
        return `${kod} - ${ad}`;
      }
      return kod || ad;
    },
    syncEditedOlusturanKod() {
      this.$nextTick(() => {
        if (!this.editedWork[0]) return;
        const resolved = this.resolveOlusturanKod(this.editedWork[0].OLUSTURAN);
        if (resolved) {
          this.editedWork[0].OLUSTURAN = resolved;
        }
      });
    },
    async listeYetkisi() {
      const userData = JSON.parse(localStorage.getItem("UserData"));
      const customerIdCode = userData.companies[0].customerId;
      try {
        const cevapYetkisi = await this.$http.get(
          "v1/User/GetComponentSettings?Id=" + customerIdCode
        );
        const yetkiKontrol = cevapYetkisi.data.data;
        yetkiKontrol.forEach((or) => {
          if (or.key == "ListeIslemleri") {
            if (this.hasUserEmailInSettingValue(or.value, userData.email)) {
              this.listVisible = true;
            }
          }
        });
      } catch (error) {
        console.error("Liste yetkisi alınamadı:", error);
      }
    },
    onSelectionChanged(e) {
      this.selectedRowsData = e.selectedRowsData;
    },
    async saveRows() {
      this.$vs.loading({
        container: "#projectRows",
        scale: 0.6,
      });
      this.rows = this.rows.map((row) => {
        const match = this.filteredAsamaRow.find(
          (asama) => asama.TRNUM === row.TRNUM
        );
        return match ? match : row;
      });

      this.rows.forEach((row) => {
        const workDate = new Date(row.ATAMA_TARIHI); // Tarih nesnesi oluştur
        const formattedDate = moment(workDate).format("DD/MM/YYYY");
        row.ATAMA_TARIHI = formattedDate;
      });
      await this.$store
        .dispatch("d7kWorkListStore/saveProjectWithRows", {
          proje: this.projectRowInfo,
          satirlar: this.rows,
        })
        .then(async (response) => {
          this.$vs.notify(response);
          await this.$store
            .dispatch(
              "d7kWorkListStore/fetchRows",
              this.addSelectedProject.EVRAKNO
            )
            .then((response) => {
              this.rows = [...response];
            });
          this.$vs.loading.close("#projectRows > .con-vs-loading");
        })
        .catch((err) => {
          this.$vs.notify(err);
          this.$vs.loading.close("#projectRows > .con-vs-loading");
        });
    },
    async deleteRow(index, TRNUM) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Aşama Silme`,
        text: "Aşama silinecek devam edilsin mi?",
        acceptText: "Sil",
        cancelText: "İptal",
        accept: async () => {
          this.dokumanlar[this.projectRowInfo[0].EVRAKNO].forEach((doc) => {
            if (doc.OR_TRNUM == String(TRNUM)) {
              // fileUploadStore/deleteFile çağrısı kaldırıldı - diğer silme API'si çalışıyor
              this.$store.dispatch("d7kWorkListStore/deleteSelectedDoc", {
                ID: doc.TRNUM,
              });
            }
          });
          await this.$store.dispatch(
            "d7kWorkListStore/fetchDokumanProject",
            this.projectRowInfo[0].EVRAKNO
          );
          // this.filteredAsamaRow = this.rows.filter(row => row.TRNUM !== TRNUM);
          this.$store.commit("d7kWorkListStore/deleteRow", TRNUM);
          this.rows = this.rows.filter((row) => row.TRNUM !== TRNUM);
        },
      });
    },
    addRow() {
      const array = {
        ACIKLAMA: "",
        ASAMA_DURUMU: "",
        ASAMA_TANIMI: "",
        ATAMA_TARIHI: new Date(),
        ATANAN_KISI: "",
        ATANAN_KISI_AD: "",
        EVRAKNO: this.addSelectedProject.EVRAKNO,
        PLATFORM: "",
        SRNUM: "",
        TAHMINI_SURE: 0,
        TRNUM: "",
        BAG_TRNUM: "",
        BEKLEDIGI_ASAMA: "",
      };
      this.rows.push(array);
      this.$nextTick(() => {
        window.scrollTo(0, document.body.scrollHeight);
        this.saveRows();
      });
    },
    fetchList() {
      this.$store.dispatch("d7kWorkListStore/fetchWorkList").then(() => {
        this.updateGridHeight();
      });
    },
    goToProjectAdd() {
      this.routeList.push({ name: "Proje / Aşama Ekle", path: "project" });
    },
    goToAddWork() {
      this.routeList.push({ name: "Çalışma Ekle", path: "addWork" });
      this.resetAddWork();
    },
    onWorkListToolbarPreparing(e) {
      const customItemNames = {
        workListToolbarActions: true,
        workListToolbarCanAddWork: true,
        workListToolbarRadios: true,
      };

      e.toolbarOptions.items = e.toolbarOptions.items.filter((item) => {
        if (customItemNames[item.name]) return false;
        if (
          item.options &&
          item.options.elementAttr &&
          item.options.elementAttr.class === "dinamic-table-listele-button"
        ) {
          return false;
        }
        return true;
      });

      const leftToolbarItems = [
        {
          location: "before",
          locateInMenu: "never",
          name: "workListToolbarActions",
          template: "workListToolbarActions",
        },
      ];
      const rightToolbarItems = [];

      if (this.isAdmin) {
        rightToolbarItems.push({
          location: "after",
          locateInMenu: "never",
          name: "workListToolbarCanAddWork",
          template: "workListToolbarCanAddWork",
        });
      }

      rightToolbarItems.push({
        location: "after",
        locateInMenu: "never",
        name: "workListToolbarRadios",
        template: "workListToolbarRadios",
      });

      rightToolbarItems.push({
        location: "after",
        locateInMenu: "never",
        widget: "dxButton",
        options: {
          text: "Listele",
          hint: "Listele",
          icon: "bulletlist",
          stylingMode: "contained",
          type: "normal",
          elementAttr: {
            class: "dinamic-table-listele-button",
          },
          onClick: () => this.fetchList(),
        },
      });

      if (leftToolbarItems.length) {
        e.toolbarOptions.items.unshift(...leftToolbarItems);
      }
      if (rightToolbarItems.length) {
        const adjustedExportIndex = e.toolbarOptions.items.findIndex(
          (item) => item.name === "exportButton"
        );
        const insertIndex =
          adjustedExportIndex >= 0
            ? adjustedExportIndex
            : e.toolbarOptions.items.length;
        e.toolbarOptions.items.splice(insertIndex, 0, ...rightToolbarItems);
      }
    },
    checkValidate(name) {
      if (name == "Project") {
        if (
          this.project.date &&
          this.project.name &&
          this.project.description &&
          this.project.priority &&
          this.project.platform &&
          this.project.plannedTime > 0 &&
          this.project.responsible &&
          this.project.deadLine &&
          this.project.endDate &&
          this.project.startDate &&
          this.project.requester
        ) {
          return false;
        } else {
          return true;
        }
      }

      if (this.isKaydetMasrafAciklamaMissing()) {
        return true;
      }

      if (this.isMasrafOnlySave()) {
        return !(
          this.selected.customer &&
          this.hasMasrafTutarKriter(this.selected.masrafTutar) &&
          this.hasTextKriter(this.selected.masrafAciklama)
        );
      }

      const workHour = Number(this.selected.workHour);
      if (
        this.selected.customer &&
        this.selected.system &&
        this.hasTextKriter(this.selected.description) &&
        ((this.selected.isHelp == "Proje" && this.selected.project) ||
          this.selected.isHelp !== "Proje") &&
        Number.isFinite(workHour) &&
        workHour > 0 &&
        this.selected.date &&
        this.selected.workType
      ) {
        return false;
      }

      return true;
    },
    getDate(newDate) {
      const date = new Date(newDate);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return (this.project.date = `${day}/${month}/${year}`); // YYYY/MM/DD formatı
    },
    saveProject() {
      this.$vs.loading({
        container: "#projectAdd",
        scale: 0.6,
      });
      if (this.project.date) {
        const date = new Date(this.project.date);
        date.setHours(12, 0, 0, 0);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        this.project.date = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.deadLine) {
        const date = new Date(this.project.deadLine);
        date.setHours(12, 0, 0, 0);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        this.project.deadLine = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.endDate) {
        const date = new Date(this.project.endDate);
        date.setHours(12, 0, 0, 0);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        this.project.endDate = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      if (this.project.startDate) {
        const date = new Date(this.project.startDate);
        date.setHours(12, 0, 0, 0);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        this.project.startDate = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      this.$store
        .dispatch("d7kWorkListStore/saveProject", this.project)
        .then((response) => {
          this.$vs.notify(response);
          this.$vs.loading.close("#projectAdd > .con-vs-loading");

          this.project = {
            date: new Date(),
            name: null,
            description: null,
            priority: null,
            platform: null,
            plannedTime: 0,
            responsible: null,
            deadLine: null,
            endDate: null,
            startDate: null,
            statu: null,
            customer: null,
          };
          this.$store.dispatch("d7kWorkListStore/fetchAllProjectList");
        })
        .catch((response) => {
          this.$vs.notify(response);
          this.$vs.loading.close("#projectAdd > .con-vs-loading");
        });
    },
    saveWork() {
      if (this.$refs.masrafTutarAdd) {
        this.selected.masrafTutar = this.$refs.masrafTutarAdd.commit();
      } else {
        this.selected.masrafTutar = parsePriceEditValue(this.selected.masrafTutar);
      }

      const validation = this.validateSaveWorkKriterler();
      if (!validation.ok) {
        this.$vs.notify({
          color: "warning",
          title: "Eksik bilgi",
          text: validation.message,
          position: "top-center",
        });
        return;
      }

      this.kriterShowErrors = false;
      this.$vs.loading({
        container: "#d7k-is-listesi-page",
        scale: 0.6,
      });
      if (this.selected.date) {
        const date = new Date(this.selected.date);
        date.setHours(12, 0, 0, 0);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        this.selected.date = `${year}/${month}/${day}`; // YYYY/MM/DD formatı
      }
      this.$store
        .dispatch("d7kWorkListStore/saveWork", this.selected)
        .then((response) => {
          this.$vs.notify(response);
          this.selected.customer = null;
          this.selected.workHour = 0;
          this.selected.workType = "101";
          this.selected.system = null;
          this.selected.description = null;
          this.selected.project = null;
          this.selected.date = Date.now();
          this.selected.user = "";
          this.selected.asama_durum = "";
          this.selected.masrafTutar = 0;
          this.selected.masrafAciklama = "";
          this.selected.isHelp = "Proje";
          this.kriterShowErrors = false;
          this.$vs.loading.close("#d7k-is-listesi-page > .con-vs-loading");
        })
        .catch((e) => {
          this.$vs.notify(e);
          this.$vs.loading.close("#d7k-is-listesi-page > .con-vs-loading");
        });
    },
    search(event) {
      if (event.target.value.length > 2) {
        this.customerOption = this.customerList.filter((customer) => {
          return customer.AD.includes(event.target.value.toUpperCase());
        });
      } else {
        this.customerOption = [];
      }
    },
    searchProject(event) {
      if (event.target.value.length > 2) {
        this.$store.dispatch("d7kWorkListStore/searchProject", {
          searchCode: event.target.value,
          customerCode: this.selected.customer
            ? this.selected.customer.KOD
            : " ",
        });
      } else {
        this.$store.commit("d7kWorkListStore/resetProjectList");
      }
    },

    searchProjectName(event) {
      if (event.target.value.length > 2) {
        this.$store.dispatch(
          "d7kWorkListStore/searchProjectName",
          event.target.value
        );
      } else {
        this.$store.commit("d7kWorkListStore/resetProjectNameList");
      }
    },
  },
  async mounted() {
    this.$store.dispatch("d7kWorkListStore/fetchWorkListCustomerList");
    this.$store.dispatch("d7kWorkListStore/fetchWorkType");
    this.$store.dispatch("d7kWorkListStore/fetchSystemList");
    this.$store.dispatch("kullaniciTakipStore/getCompanyUsers");
    this.$store.dispatch("d7kWorkListStore/fetchErpUser");
    this.$store.dispatch("d7kWorkListStore/fetchStatuList");
    this.$store.dispatch("d7kWorkListStore/fetchPlatformList");
    this.$store.dispatch("d7kWorkListStore/fetchRowPlatformList");
    this.$store.dispatch("d7kWorkListStore/fetchRowStageList");
    this.$store.dispatch("d7kWorkListStore/fetchAdminStatuList");
    await this.$store.dispatch("signalRStore/startUploadHub");
    await this.$store.dispatch("signalRStore/listenUpload");
    await this.$store.dispatch("d7kWorkListStore/fetchAllProjectList");
    this.asamaUser = this.myUser.erpUserName;
    await this.$store.dispatch("d7kWorkListStore/fetchAllAsamaList");
    this.$store.dispatch("d7kWorkListStore/fethWorkStatus");
    // this.filteredAsamaRow = { ...this.filteredAsamaStatu }
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
  computed: {
    ...mapGetters("d7kWorkListStore", {
      workList: "getWorkList",
      customerList: "getCustomerList",
      systemList: "getSystemList",
      projectList: "getProject",
      workType: "getWorkType",
      erpUserList: "getErpUserList",
      statuList: "getStatuList",
      platformList: "getPlatformList",
      rowPlatformList: "getRowPlatformList",
      rowStageList: "getRowStageList",
      projectNameList: "getProjectNameList",
      projectRow: "getProjectRow",
      fileUrlList: "getFileUrlList",
      dokumanlar: "getDokumanlar",
      allProjectList: "getAllProject",
      filteredAllProject: "getFilteredAllProject",
      adminStatuList: "getAdminStatuList",
      asamaList: "getAsamaList",
      filteredAsamaStatu: "getFilteredAsamaRow",
      asamaListDoc: "getAsamaListDoc",
      faturalar: "getFaturalar",
      calisilanSaat: "getCalisilanSaat",
    }),

    ...mapGetters("signalRStore", {
      myUser: "getMyUser",
    }),

    dataSource() {
      return new DataSource({
        store: new ArrayStore({
          data: this.workList,
          key: "EVRAKNO",
        }),
      });
    },
    isAdmin() {
      return this.listVisible;
    },
    isOfflineDetailAdmin() {
      return this.shouldFetchAllOfflineUsers();
    },
    gridDataSource() {
      return this.dataSource;
    },
    asamaDurumuChange(asamaDurumu) {
      return (asamaDurumu) => {};
    },
    selectedStatu: {
      get() {
        return this.$store.getters["d7kWorkListStore/getSelectedStatu"];
      },
      set(newValue) {
        this.$store.commit("d7kWorkListStore/setSelectedStatu", newValue);
      },
    },
    selectedAsamaStatu: {
      get() {
        return this.$store.getters["d7kWorkListStore/getSelectedAsamaStatu"];
      },
      set(newValue) {
        this.$store.commit("d7kWorkListStore/setSelectedAsamaStatu", newValue);
      },
    },
    filteredAsamaList: {
      get() {
        return this.$store.getters["d7kWorkListStore/getFilteredAsamaList"];
      },
      set(newValue) {
        this.$store.dispatch("d7kWorkListStore/fetchFilterAsamaList", newValue);
      },
    },
    canAddWork: {
      get() {
        return this.$store.getters["d7kWorkListStore/getWorkAddStatus"];
      },
      set(newValue) {
        this.$store.dispatch("d7kWorkListStore/setWorkStatus", newValue);
      },
    },
    asamaUser: {
      get() {
        return this.$store.getters["d7kWorkListStore/getAsamaUser"];
      },
      set(newValue) {
        this.$store.commit("d7kWorkListStore/setAsamaUser", newValue);
      },
    },
    listType: {
      get() {
        return this.$store.getters["d7kWorkListStore/getListType"];
      },
      set(newValue) {
        this.$store.commit("d7kWorkListStore/setListType", newValue);
      },
    },
    getTarih() {
      return (tarih) => {
        return moment(tarih).format("DD/MM/YYYY");
      };
    },
    routePath() {
      return this.routeList[this.routeList.length - 1].path;
    },
  },
  watch: {
    filteredAsamaStatu() {
      this.filteredAsamaRow = JSON.parse(
        JSON.stringify(this.filteredAsamaStatu)
      );
    },
    asamaGoster(value) {
      if (value) {
        this.$store.dispatch("d7kWorkListStore/fetchAllAsamaList");
      }
    },
    async routePath(value) {
      if (value === "workList") {
        this.$nextTick(() => this.updateGridHeight());
      }
      if (value == "addWork") {
        this.loadPasifZaman(this.selected.date);
      }
    },
    fileUploadPopUp(value) {
      if (!value) {
        this.fileIndex = 0;
      }
    },
    selectedStatu() {
      this.$store.dispatch("d7kWorkListStore/fetchAllProjectList");
    },
    "selected.isHelp": function (newVal, oldVal) {
      if (newVal !== "Proje") {
        this.selected.project = null;
        this.selected.asama_durum = "";
      }
    },
    "selected.masrafTutar": function (newVal) {
      const workHour = Number(this.selected.workHour);
      if (
        this.hasMasrafTutarKriter(newVal) &&
        (!Number.isFinite(workHour) || workHour === 0)
      ) {
        this.selected.isHelp = "Masraf";
      }
    },
    "selected.workHour": function (newVal) {
      if (
        Number(newVal) > 0 &&
        this.selected.isHelp === "Masraf" &&
        !this.hasMasrafTutarKriter(this.selected.masrafTutar)
      ) {
        this.selected.isHelp = "Proje";
      }
    },
    "selected.date": function (newVal) {
      this.loadPasifZaman(newVal);

      if (this.offlineDetailPopup) {
        this.loadOfflineDetail();
      }

      if (this.workDetailPopup) {
        this.loadWorkDetail();
      }
    },
    editedWork: {
      handler(newVal) {
        if (!newVal || !newVal[0]) return;
        if (newVal[0].ISTYPE !== "Proje") {
          this.editedWork[0].PROJE = "";
          this.editedWork[0].ASAMA_TANIMI = "";
          this.editedWork[0].PROJE_ADI = "";
        }
      },
      deep: true,
    },
    editPopUp(value) {
      if (value && this.editedWork[0]) {
        this.syncEditedOlusturanKod();
      } else if (!value) {
        this.editedWork = [];
        this.highlightedWorkEvrakNo = null;
      }
    },
    erpUserList() {
      if (this.editPopUp && this.editedWork[0]) {
        this.syncEditedOlusturanKod();
      }
    },
    filterProject: {
      handler(newValue) {
        this.$store.commit("d7kWorkListStore/updateFilterProject", newValue);
      },
      deep: true, // Derin izleme aktif
    },
    asamaFilter: {
      handler(newValue) {
        this.$store.commit("d7kWorkListStore/updateAsamaFilter", newValue);
      },
      deep: true, // Derin izleme aktif
    },
    async addSelectedProject(value) {
      if (value) {
        this.$vs.loading({
          container: "#projectRows",
          scale: 0.6,
        });
        await this.$store
          .dispatch("d7kWorkListStore/fetchRows", value.EVRAKNO)
          .then((response) => {
            this.rows = [...response];
            this.trNumList = this.rows.map((item) => item.TRNUM);
          });
        await this.$store
          .dispatch("d7kWorkListStore/fetchProjectEvrak", value.EVRAKNO)
          .then((response) => {
            this.projectRowInfo = response;
          });
        await this.$store.dispatch(
          "d7kWorkListStore/fetchDokumanProject",
          value.EVRAKNO
        );
        this.$vs.loading.close("#projectRows > .con-vs-loading");
      }
    },
  },
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style>
@import url("https://fonts.googleapis.com/icon?family=Material+Icons");

.time-container {
  display: flex;
  gap: 15px;
  justify-content: center;
  align-items: center;
}

.time-box {
  display: flex;
  align-items: center;
  background: #222;
  color: white;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  flex-direction: column;
}

.time-box .material-icons {
  margin-right: 8px;
  font-size: 1.5em;
}

.offline {
  color: red;
}

.only-offline {
  color: orange;
}

.online {
  color: green;
}

.total {
  color: blue;
}

.statusOptions {
  position: absolute;
  font-size: 10px;
}

.adminWdgButton {
  width: 75px;
  height: 75px;
}

.statu2 {
  transition: transform ease-in-out 0.3s;
}

.wdgBtn {
  font-size: 10px;
}

.adminWdgButton,
.statu {
  position: absolute;
  bottom: 0px;
  right: 0px;
  transition: transform ease-in-out 0.3s;
}

.statu3 {
  display: flex;
  justify-content: flex-end;
  width: 75px;
  display: flex;
  position: absolute;
  bottom: 0px;
  right: 0px;
  height: 75px;
  transition: transform ease-in-out 0.3s;
}

.statu:hover .statu3 {
  width: 460px;
  height: 90px;
}

.statu {
  z-index: 1;
}

.statu:hover {
  display: flex;
  height: 150px;
  width: 150px;
  z-index: 1;
  align-items: flex-end;
  justify-content: flex-end;
}

.adminWidget {
  width: 75px;
  height: 75px;
  transition: width 0.3s ease-in-out, height 0.3s ease-in-out;
}

.adminWidget:hover {
  height: 155px;
  width: 155px;
}

.adminWidget:hover .adminWdgButton:nth-child(2) {
  transform: translateY(-85px);
}

.adminWidget:hover .adminWdgButton:nth-child(3) .statu {
  transform: translate(-75px, -50px);
}

.adminWidget:hover .adminWdgButton:nth-child(3) .statu2 {
  transform: translate(-75px, -50px);
}

.adminWidget:hover .adminWdgButton:nth-child(3) .statu:hover + .statu2 {
  transform: translate(-150px, -100px);
}

.adminWidget:hover
  .adminWdgButton:nth-child(3)
  .statu:hover
  .statu3
  button:first-child {
  transform: translateX(-80px);
  background-color: #317a1e !important;
  width: 100px !important;
  height: 100px !important;
}

.adminWidget:hover
  .adminWdgButton:nth-child(3)
  .statu:hover
  .statu3
  button:nth-child(2) {
  transform: translateX(-185px);
  background-color: #955301 !important;
  width: 100px !important;
  height: 100px !important;
}

.adminWidget:hover
  .adminWdgButton:nth-child(3)
  .statu:hover
  .statu3
  button:nth-child(3) {
  transform: translateX(-290px);
  background-color: #157997 !important;
  width: 100px !important;
  height: 100px !important;
}

.adminWidget:hover
  .adminWdgButton:nth-child(3)
  .statu:hover
  .statu3
  button:nth-child(4) {
  background-color: black !important;
  transform: translateX(-395px);
  width: 100px !important;
  height: 100px !important;
}

.statu2:hover {
  transform: translate(-150px, -100px);
}

.adminWidget:hover .adminWdgButton:nth-child(4) {
  transform: translate(-75px, 30px);
}

.fatura2 button {
  position: absolute;
  z-index: 0;
}

.fatura .fats {
  z-index: 1;
}

.fatura2 {
  transition: transform ease-in-out 0.3s;
  top: 0px;
  position: absolute;
}

.fatura:hover .fatura2 {
  transform: translateY(-80px);
}

.fatura:hover .fatura2 button:last-child {
  transform: translateY(-80px);
}

/* .adminWidget:hover {
  width: 160px;
  height: 160px;
}

.adminWidgButton:not(:first-child) {
  font-size: 10px;
  z-index: 100
}

.statusOptions {
  font-size: 7px;
}


.adminWidget:hover .statusOptions {
  width: 80px !important;
  height: 80px !important;
  bottom: 40px !important;
  right: 85px !important;
}

.adminWidgButton:nth-child(3):hover+.opt1 {
  width: 60px !important;
  height: 60px !important;
  bottom: 120px !important;
  right: 150px !important;
} */

/* .adminWidgButton:nth-child(3):hover+.statusOptions:nth-child(2) {
  width: 60px !important;
  height: 60px !important;
  bottom: 80px !important;
  right: 150px !important;
}

.adminWidgButton:nth-child(3):hover+.statusOptions:nth-child(3) {
  width: 60px !important;
  height: 60px !important;
  bottom: 40px !important;
  right: 150px !important;
} */

/* .adminWidget:hover .adminWidgButton:nth-child(2) {
  width: 80px !important;
  height: 80px !important;
  bottom: 85px !important;
}

.adminWidget:hover .adminWidgButton:nth-child(3) {
  width: 80px !important;
  height: 80px !important;
  bottom: 40px !important;
  right: 75px !important;
  z-index: 100;
}

.adminWidget:hover .adminWidgButton:last-child {
  width: 80px !important;
  height: 80px !important;
  bottom: -50px !important;
  right: 71px !important;
} */

.started-class,
.started-class td {
  background-color: #87ceeb57 !important;
}

.planned-class,
.planned-class td {
  background-color: antiquewhite !important;
}

.completed-class,
.completed-class td {
  background-color: #b1e3ac69 !important;
}

.cancelled-class,
.cancelled-class td {
  background-color: #ff000021 !important;
}

.postponed-class,
.postponed-class td {
  background-color: #f9e58e73 !important;
}

.offer-class,
.offer-class td {
  background-color: #d3d3d35c !important;
}

.tested-class,
.tested-class td {
  background-color: #e2ade670 !important;
}

.rightButton .asama {
  display: none;
}

.rightButton:hover .asama {
  display: flex;
}

.rightButton:hover .asamaIcon {
  display: none;
}

.rightButton:hover {
  width: 70px !important;
  height: 70px !important;
  right: 20px !important;
  bottom: 90px !important;
}

.rightButton .vs-button--text {
  display: flex;
  justify-content: center;
  align-items: center;
}

.docDiv {
  font-weight: bold;
  border-radius: 5px;
  background-position: initial;
  background-size: initial;
  background-repeat: initial;
  background-attachment: initial;
  background-origin: initial;
  background-clip: initial;
}

.docTd {
  overflow: hidden;
  display: flex;
  height: 100px;
  max-height: 100px;
  flex-direction: column;
  overflow-y: scroll;
}

/* Scroll bar'ın genişliği */
.docTd::-webkit-scrollbar {
  width: 3px;
  /* Dikey scroll bar genişliği */
}

/* Scroll bar'ın ray kısmı (arka planı) */
.docTd::-webkit-scrollbar-track {
  background: #f1f1f1;
}

/* Scroll bar'ın hareketli kısmı */
.docTd::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;
}

/* Scroll bar hover olduğunda */
.docTd::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.file-upload {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  margin: 8px;
}

.file-upload-label {
  display: inline-block;
  padding: 10px 20px;
  background-color: #007bff;
  color: #fff;
  cursor: pointer;
  border-radius: 5px;
  text-align: center;
}

.file-upload-label input {
  display: none;
}

.file-info {
  text-align: center;
}

.upload-button {
  padding: 10px 20px;
  background-color: #28a745;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.upload-button:hover {
  background-color: #218838;
}

.project-card {
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  font-family: Arial, sans-serif;
  color: #333;
  margin: 0px auto 20px auto;
}

.card-header {
  background: linear-gradient(
    30deg,
    rgb(134, 82, 255) 0%,
    rgb(62, 201, 214) 100%
  );
  color: #fff;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  font-size: 14px;
}

.document-number {
  font-size: 16px;
}

.date {
  font-size: 14px;
  opacity: 0.85;
}

.card-body {
  padding: 16px;
}

.project-title {
  font-size: 18px;
  font-weight: bold;
  margin: 8px 0;
  color: #333;
}

.customer-name {
  font-size: 15px;
  margin: 4px 0 8px;
  color: #555;
}

.project-description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.datePick input {
  width: 100%;
}

.stroke {
  fill: #ff8400;
  stroke: #ff8400;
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

#gridContainer {
  height: 650px;
}

.period {
  width: 50px;
  height: 50px;
  line-height: 1;
}

.period-shadow {
  box-shadow: rgb(107 126 240) 0px 3px 7px 0px;
}

.tableProjectList {
}

.tableList {
  border-collapse: collapse;
  width: 100%;
  border-radius: 0;
}

.tableList th:first-child {
  border-top-left-radius: 8px;
}

.tableList th:last-child {
  border-top-right-radius: 8px;
}

.tableList th:not(:last-child) {
  border-right: solid 1px #b9b9b9;
}

.tableProjectList th,
.tableList th {
  background-color: #d3d3d3;
  padding: 13px 8px;
  color: black;
}

/* .tableProjectList tr:nth-child(1) td {
  background-color: #d3d3d3;
} */

.tableProjectList .firstTr td {
  background-color: #d3d3d3;
  padding: 5px 10px 10px 5px;
}

.tableProjectList tr:not(:first-child):not(:nth-child(2)) td,
.tableList tr:not(:first-child) td {
  padding: 15px 8px;
  border-bottom: 1px solid #d5d2d2;
}

.tableProjectList tbody tr td {
  background-color: white;
  padding: 15px 8px;
  border-bottom: 1px solid #d5d2d2;
}

.tableList tr:not(:first-child) td:not(:last-child) {
  border-right: solid 1px #d5d2d2;
}

.tableList tr td:first-child {
  border-left: 1px solid #d5d2d2;
}

.tableList tr td:last-child {
  border-right: 1px solid #d5d2d2;
}

.isListesi .dx-datagrid-rowsview tbody tr:nth-child(odd) {
  background-color: #8b95c33b;
}

.handle {
  cursor: move;
}

.ghost td {
  background-color: rgb(230, 230, 253) !important;
}

.kisiSec input {
  height: 32px;
}

.masraf-tutar-cell {
  display: block;
  width: 100%;
  text-align: right;
}

.kriter-input-wrap {
  position: relative;
}

#d7k-is-listesi-page,
.d7k-is-listesi-edit-popup {
  --kriter-field-height: 36px;
}

#d7k-is-listesi-page .kriter-label,
.d7k-is-listesi-edit-popup .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#d7k-is-listesi-page .kriter-label-error,
.d7k-is-listesi-edit-popup .kriter-label-error {
  color: #ea5455 !important;
}

#d7k-is-listesi-page .kriter-input-wrap .vs-con-input,
#d7k-is-listesi-page .kriter-input-wrap .vs-con-input-label,
.d7k-is-listesi-edit-popup .kriter-input-wrap .vs-con-input,
.d7k-is-listesi-edit-popup .kriter-input-wrap .vs-con-input-label {
  width: 100%;
}

#d7k-is-listesi-page .kriter-input-wrap .kriter-input .vs-input--input,
.d7k-is-listesi-edit-popup .kriter-input-wrap .kriter-input .vs-input--input {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height);
  font-size: 14px;
  border-radius: 4px;
  box-sizing: border-box;
}

#d7k-is-listesi-page .kriter-input-wrap .price-edit-input,
#d7k-is-listesi-page .kriter-input-wrap .kriter-price-input,
.d7k-is-listesi-edit-popup .kriter-input-wrap .price-edit-input,
.d7k-is-listesi-edit-popup .kriter-input-wrap .kriter-price-input {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 28px !important;
  line-height: var(--kriter-field-height);
  font-size: 14px;
  border-radius: 4px;
  box-sizing: border-box;
}

#d7k-is-listesi-page .kriter-clear-btn,
.d7k-is-listesi-edit-popup .kriter-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 18px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  z-index: 2;
}

#d7k-is-listesi-page .kriter-clear-btn:hover,
.d7k-is-listesi-edit-popup .kriter-clear-btn:hover {
  color: #ea5455;
}

.dinamic-table-listele-button.dx-button-mode-contained {
  background-color: rgba(var(--vs-primary), 1) !important;
  border-color: rgba(var(--vs-primary), 1) !important;
}

.dinamic-table-listele-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-listele-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.dinamic-table-listele-button.dx-button-mode-contained.dx-state-hover {
  background-color: rgba(var(--vs-primary), 0.85) !important;
  border-color: rgba(var(--vs-primary), 0.85) !important;
}

.dinamic-table-secilenleri-button.dx-button-mode-contained {
  background-color: #fa9e00 !important;
  border-color: #fa9e00 !important;
}

.dinamic-table-secilenleri-button.dx-button-mode-contained .dx-button-text,
.dinamic-table-secilenleri-button.dx-button-mode-contained .dx-icon {
  color: #fff !important;
}

.dinamic-table-secilenleri-button.dx-button-mode-contained.dx-state-hover {
  background-color: #d44e4e !important;
  border-color: #d44e4e !important;
}

.isListesi .work-list-toolbar-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin: 0 8px 0 0;
  padding: 0;
  white-space: nowrap;
}

.isListesi .work-list-toolbar-dx-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  color: #fff;
  transition: background-color 0.2s, border-color 0.2s;
}

.isListesi .work-list-toolbar-dx-btn .dx-icon {
  font-size: 18px;
  line-height: 1;
}

.isListesi .work-list-toolbar-dx-btn--proje {
  background-color: #8652ff;
  border-color: #8652ff;
}

.isListesi .work-list-toolbar-dx-btn--proje:hover:not(:disabled) {
  background-color: #7040e8;
  border-color: #7040e8;
}

.isListesi .work-list-toolbar-dx-btn--danger {
  background-color: #ea5455;
  border-color: #ea5455;
}

.isListesi .work-list-toolbar-dx-btn--danger:hover:not(:disabled) {
  background-color: #d44e4e;
  border-color: #d44e4e;
}

.isListesi .work-list-toolbar-dx-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.isListesi .work-list-toolbar-can-add-work {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin: 0 8px 0 0;
  padding: 0 4px;
  white-space: nowrap;
}

.isListesi .work-list-toolbar-can-add-work__label {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.2;
  color: rgba(var(--vs-primary), 1);
}

.isListesi .work-list-toolbar-radios {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  margin: 0 8px 0 0;
  padding: 0 4px;
  white-space: nowrap;
}

.isListesi .work-list-toolbar-radios .vs-radio {
  margin: 0;
}

.offline-time-card {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.work-detail-card {
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.offline-time-card:hover {
  background-color: #fff4f4;
  border-color: #ea5455 !important;
  box-shadow: 0 2px 8px rgba(234, 84, 85, 0.2);
}

.work-detail-card:hover {
  background-color: #f4fff7;
  border-color: #28a745 !important;
  box-shadow: 0 2px 8px rgba(40, 167, 69, 0.2);
}

.offline-detail-header {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 12px;
  padding: 10px;
  background: #f8f8f8;
  border-radius: 6px;
}

.offline-detail-status {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 12px;
  color: white;
  font-weight: bold;
  font-size: 12px;
}

.offline-detail-status--active {
  background-color: #28a745;
}

.offline-detail-status--passive {
  background-color: #ea5455;
}

.offline-detail-popup .vs-popup {
  width: 90vw !important;
  max-width: 1400px !important;
}

.offline-detail-loading {
  padding: 12px;
  font-weight: bold;
  color: #666;
}

.offline-detail-admin-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-height: 75vh;
  overflow-y: auto;
  padding-right: 6px;
}

.offline-detail-person-card {
  border: 1px solid #dedede;
  border-radius: 8px;
  padding: 10px;
  background: #fff;
}

.offline-detail-person-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 8px 10px;
  margin-bottom: 8px;
  background: #f8f8f8;
  border-radius: 6px;
}

.offline-detail-email {
  margin-left: 8px;
  color: #777;
  font-size: 12px;
}

.offline-detail-person-totals {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  font-weight: bold;
}

.offline-detail-person-totals span:nth-child(1) {
  color: #28a745;
}

.offline-detail-person-totals span:nth-child(2) {
  color: #ea5455;
}

.offline-detail-person-totals span:nth-child(3) {
  color: #333;
}
</style>
