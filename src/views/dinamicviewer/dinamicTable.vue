<template>
  <div>
    <div v-if="comp.componentType == 12">
      <vs-alert color="danger" icon-pack="feather" icon="icon-info">
        <span>
          <strong>*</strong> işareti olan alanlar boş geçilemez.
        </span>
      </vs-alert>
      <div class="options">
        <div class="option" :key="dinamicFilter.name" v-for="dinamicFilter in filters">
          <vs-input
            v-if="dinamicFilter.type == 'text'"
            class="w-full"
            style="width: 85% !important"
            v-model="dinamicFilter.value"
            :placeholder="dinamicFilter.placeHolder"
          />
          <datepicker
            v-if="dinamicFilter.type == 'date'"
            :language="languages.tr"
            format="yyyy/MM/dd"
            style="width: 85% !important"
            v-model="dinamicFilter.value"
            :placeholder="dinamicFilter.placeHolder"
          ></datepicker>
          <vs-checkbox
            v-if="dinamicFilter.type == 'check'"
            v-model="dinamicFilter.value"
            style="width: 85% !important"
          >{{ dinamicFilter.placeHolder }}</vs-checkbox>
          <v-select
            v-if="dinamicFilter.type == 'select'"
            v-model="dinamicFilter.value"
            style="width: 85% !important; backgroud-color: #fff"
            :options="dinamicFilter.data"
            :placeholder="dinamicFilter.placeHolder"
          />
          <span v-if="dinamicFilter.requ" class="req">
            <strong>*</strong>
          </span>
        </div>

        <div class="option">
          <vs-button class="mr-3 mb-2" width="100%" @click="applyFilter()">Listele</vs-button>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap right" v-if="showPagination || todoMood">
      <div class="btn-group">
        <vs-button type="filled" @click="pagination(30)">30 GÜN</vs-button>
        <vs-button type="filled" @click="pagination(90)">3 AY</vs-button>
        <vs-button type="filled" @click="pagination(365)">1 YIL</vs-button>
        <vs-button type="filled" @click="pagination(0)">TÜMÜ</vs-button>
        <vs-button v-if="todoMood" type="filled" @click="showTodoStats()">İŞ DURUMLARI</vs-button>
      </div>
    </div>

    <div class="flex flex-wrap right" v-if="showPaginationWork || workMood">
      <div class="btn-group">
        <vs-button type="filled" @click="pagination(30)">30 GÜN</vs-button>
        <vs-button type="filled" @click="pagination(90)">3 AY</vs-button>
        <vs-button type="filled" @click="pagination(365)">1 YIL</vs-button>
        <vs-button type="filled" @click="pagination(1000)">TÜMÜ</vs-button>
        <vs-button v-if="workMood" type="filled" @click="showWorkStats()">PROJELER</vs-button>
      </div>
    </div>

    <div class="vx-row" v-if="comp.key == 'MagazaGecmisSiparisler'">
      <!-- COL 2 -->
      <div class="vx-col w-full">
        <div class="btn" style="float: right !important; margin-bottom: 1% !important">
          <vs-button @click="MagazaSiparisListele" style="width: 220px">Satışları Listele</vs-button>
        </div>
      </div>
    </div>
    <div ref="gridWrapper" class="dinamic-table-grid-wrapper">
    <DxDataGrid
      :data-source="dataSource"
      width="100%"
      :height="gridHeight"
      :word-wrap-enabled="true"
      :columns="columns"
      :show-borders="true"
      :remote-operations="false"
      column-resizing-mode="widget"
      :column-min-width="50"
      :row-alternation-enabled="allowRowAlternative"
      :allow-column-reordering="true"
      :allow-column-resizing="true"
      :column-auto-width="true"
      @exporting="onExporting"
      @context-menu-preparing="onContextMenuPreparing"
      @toolbar-preparing="onToolbarPreparing"
    >
      <DxPaging :page-size="20" />
      <DxPager :show-page-size-selector="true" :allowed-page-sizes="pageSizes" :show-info="true" />
      <DxColumnFixing :enabled="true" />
      <DxStateStoring :enabled="true" type="custom" storage-key="storage" :customSave="saveLayout" />
      <DxColumnChooser :enabled="true" />
      <DxGroupPanel :visible="true" />
      <DxHeaderFilter :visible="true" />
      <DxFilterRow :visible="true" />
      <DxFilterPanel :visible="true" />
      <DxGrouping :auto-expand-all="true" :context-menu-enabled="true" />
      <DxExport :enabled="true" :allow-export-selected-data="true" />
      <DxSortByGroupSummaryInfo summary-item="count" />
      <DxSummary>
        <DxTotalItem column="BAKIYE" summary-type="sum" value-format="#,##0.##" />
        <DxGroupItem
          column="STOK"
          summary-type="sum"
          :show-in-group-footer="true"
          value-format="0,###"
          display-format="Stok: {0}"
        />
        <DxGroupItem
          column="SIPARIS"
          summary-type="sum"
          :show-in-group-footer="true"
          value-format="0,###"
          display-format="Sipariş: {0}"
        />
        <DxGroupItem
          column="TOPLAM"
          summary-type="sum"
          :show-in-group-footer="true"
          value-format="0,###"
          display-format="Toplam: {0}"
        />
        <DxTotalItem
          column="TOPLAM_STOK"
          value-format="#,##0.##"
          summary-type="sum"
          display-format="{0}"
          alignment="right"
        />
      </DxSummary>
      <template #chbStatus="{ data }">
        <div>
          <span
            v-if="data.data.DURUM == 'Borçlu Hesap'"
            class="flex items-center px-2 py-1 rounded"
          >
            <div class="h-3 w-3 rounded-full mr-2 bg-danger"></div>BORÇLU HESAP
          </span>
          <span
            v-if="data.data.DURUM == 'Alacaklı Hesap'"
            class="flex items-center px-2 py-1 rounded"
          >
            <div class="h-3 w-3 rounded-full mr-2 bg-success"></div>ALACAKLI HESAP
          </span>
        </div>
      </template>
      <template #grfkPrintTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-avatar icon-pack="feather" icon="icon-printer" @click="printPage(data)" />
        </div>
      </template>
      <template #grfkTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-chip color="primary">
            <vs-avatar icon-pack="feather" icon="icon-edit" @click="openEdit(data)" />
            <span>Düzenle</span>
          </vs-chip>
          <vs-chip color="primary">
            <vs-avatar icon-pack="feather" icon="icon-delete" @click="removeTask(data)" />
            <span>Sil</span>
          </vs-chip>
        </div>
      </template>
      <template #visibleCountingTmp="{ data }">
        <div class="flex flex-wrap">
          <vs-chip color="dark" v-if="data.data.IsVisible">
            <vs-avatar icon-pack="feather" icon="icon-eye-off" />
            <span>Kör Sayım</span>
          </vs-chip>
          <vs-chip color="success" v-else>
            <vs-avatar icon-pack="feather" icon="icon-eye" />
            <span>Açık Sayım</span>
          </vs-chip>
        </div>
      </template>
      <template #startCountingTmp="{ data }">
        <div class="flex flex-wrap">
          <vs-chip color="success" v-if="data.data.IsStart">Aktif</vs-chip>
          <vs-chip color="danger" v-else>Pasif</vs-chip>
        </div>
      </template>
      <template #todoProcTemp="{ data }">
        <div class="flex flex-wrap">
          <vx-tooltip text="İş Düzenle">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
              @click="editTodoClick(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="İş Sil">
            <vs-button
              style="margin-left: 5px"
              radius
              color="danger"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
              @click="deleteTodo(data)"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #specialWorkTemp="{ data }">
        <div class="flex flex-wrap">
          <vx-tooltip text="İş Onaylandı" v-if="data.data.WorkVerify === true">
            <vs-button
              style="margin-left: 5px"
              radius
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-check"
              @click="editWorkVerifyClick(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="İş Onaylanmadı" v-else>
            <vs-button
              style="margin-left: 5px"
              radius
              color="dark"
              type="filled"
              icon-pack="feather"
              icon="icon-lock"
              @click="editWorkVerifyClick(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="İş Düzenle">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
              @click="editWorkClick(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="İş Sil">
            <vs-button
              style="margin-left: 5px"
              radius
              color="danger"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
              @click="deleteWork(data)"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #countingProcTemp="{ data }">
        <div class="flex flex-wrap">
          <vx-tooltip text="Sayımı Durdur" v-if="data.data.IsStart">
            <vs-button
              radius
              color="danger"
              style="margin-left: 5px"
              type="filled"
              icon-pack="feather"
              icon="icon-pause"
              @click="stopCounting(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="Sayımı Başlat" v-else>
            <vs-button
              radius
              style="margin-left: 5px"
              color="success"
              type="filled"
              icon-pack="feather"
              icon="icon-play"
              @click="startCounting(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="Sayımı Düzenle">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-edit"
              @click="editCounting(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="Ürünleri Yenile" v-if="data.data.IsStart">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-repeat"
              @click="reloadCounting(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="Sayımı Sil">
            <vs-button
              style="margin-left: 5px"
              radius
              color="danger"
              type="filled"
              icon-pack="feather"
              icon="icon-trash"
              @click="deleteCounting(data)"
            ></vs-button>
          </vx-tooltip>
          <vx-tooltip text="Sayım Özeti">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-list"
              @click="showCountingSum(data)"
            ></vs-button>
          </vx-tooltip>

          <vx-tooltip text="Sayımı İncele">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-book-open"
              @click="showCountingDetail(data)"
            ></vs-button>
          </vx-tooltip>

          <!-- //AÇIK SAYIMDA Mukayese olmaz -->
          <!-- <vx-tooltip text="Mukayese Görüntüle" v-if="!data.data.IsStart"> -->
          <vx-tooltip text="Mukayese Görüntüle">
            <vs-button
              style="margin-left: 5px"
              radius
              color="warning"
              type="filled"
              icon-pack="feather"
              icon="icon-git-commit"
              @click="mukayeseListesiAc(data)"
            ></vs-button>
          </vx-tooltip>
        </div>
      </template>
      <template #magazaeditTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-button
            v-if="!data.data.ErpAktarildimi"
            color="warning"
            style="
              padding: 0.15rem 2rem !important;
              padding-left: 0px !important;
              width: 40px;
            "
          >
            <vs-avatar
              style="height: 100%"
              icon-pack="feather"
              icon="icon-edit"
              @click="magazaGecmisSiparisSec(data)"
            />
          </vs-button>
          <vs-button
            color="danger"
            style="
              padding: 0.15rem 2rem !important;
              margin-left: 10px;
              padding-left: 0px !important;
              width: 40px;
            "
          >
            <vs-avatar
              style="height: 100%"
              icon-pack="feather"
              icon="icon-trash-2"
              @click="magazaGecmisSiparisSil(data)"
            />
          </vs-button>
        </div>
      </template>
      <template #erpAktarildiMiTemplate="{ data }">
        <div class="flex flex-wrap">
          <vs-chip transparent color="success" v-if="data.data.ErpAktarildimi">Aktarıldı</vs-chip>
          <vs-chip transparent color="danger" v-if="!data.data.ErpAktarildimi">Aktarılmadı</vs-chip>
        </div>
      </template>

      <template #groupFormYazdirTemplate="{ data }">
        <div class="vx-row">
          <div class="vx-col w-full sm:w-1/6">Evrak No: {{ data.key }}</div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-button
              color="success"
              icon="icon-printer"
              icon-pack="feather"
              size="small"
              @click="evrakYazdir(data.data)"
            >Yazdır</vs-button>
          </div>
          <div class="vx-col w-full sm:w-4/6"></div>
        </div>
      </template>
    </DxDataGrid>
    </div>
    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="openCustomer">
      <grp-added :requestGraphic="selected" v-on:addedCrmEvent="addedCrm" />
    </vs-popup>
    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editCount">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Sayım Adı</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="inputx" placeholder="Sayım Adı" v-model="selectedCount.Name" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Bitiş Zamanı</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <flat-pickr
              :config="configdateTimePicker"
              v-model="selectedCount.EndTime"
              placeholder="Bitiş Zamanı"
            />
          </div>
        </div>

        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Kör Sayım</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-checkbox v-model="selectedCount.IsVisible">Aktif</vs-checkbox>
          </div>
        </div>

        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="updateCounting()">Sayımı Düzenle</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editTodo">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>İş Adı</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" placeholder="İş Adı" v-model="selectedTodo.WorkName" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>İş Durumu</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-select
              autocomplete
              class="selectExample"
              label
              v-model="selectedStatus"
              width="100%"
            >
              <vs-select-item
                :key="index"
                :value="item"
                :text="item.name"
                v-for="(item, index) in todoStatutes"
              />
            </vs-select>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUpdateTodo()">Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="DÜZENLE" :active.sync="editWork">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Açıklama</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-textarea placeholder="Açıklama" v-model="selectedWork.Description" />
          </div>
        </div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Çalışma Saati</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" v-model="selectedWork.WorkTime" />
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveUpdateWork()">Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>

    <vs-popup class="holamundo" title="İş Durumları" :active.sync="showTodoStatus">
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" placeholder="Durum" v-model="statName" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveTodoStatus()">Kaydet</vs-button>
          </div>
        </div>
        <vs-table
          ref="table"
          width="100%"
          height="80%"
          single
          v-model="selected"
          max-items="6"
          pagination
          :data="todoStatutes"
        >
          <template slot="thead">
            <vs-th sort-key="id">Kod</vs-th>
            <vs-th sort-key="name">Ad</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.id }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.name }}</p>
                </vs-td>
                <vs-td>
                  <vx-tooltip text="Durum Sil">
                    <vs-button
                      style="margin-left: 5px"
                      radius
                      color="danger"
                      type="filled"
                      icon-pack="feather"
                      icon="icon-trash"
                      @click="deleteTodoStat(tr.id)"
                    ></vs-button>
                  </vx-tooltip>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Proje Düzenle" :active.sync="editWorkStatus">
      <div>
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-1/3 w-full">
            <span>Proje Adı</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" placeholder="Proje Adı" v-model="selectedEditWork.name" />
          </div>
          <br />
          <br />
          <br />
          <div class="vx-col sm:w-1/3 w-full">
            <span>Aktiflik Durumu</span>
          </div>
          <div class="vx-col sm:w-2/3 w-full">
            <vs-checkbox v-model="selectedEditWork.isActive"></vs-checkbox>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col sm:w-2/3 w-full ml-auto">
            <vs-button
              class="mr-3 mb-2"
              width="100%"
              @click="saveUpdateWorkStatus()"
            >Düzenlemeyi Kaydet</vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
    <vs-popup class="holamundo" title="Projeler" :active.sync="showWorkStatus">
      <div id="data-list-list-view" class="data-list-container">
        <div class="vx-row mb-6">
          <div class="vx-col sm:w-2/3 w-full">
            <vs-input class="w-full" placeholder="Proje" v-model="statName" />
          </div>
          <div class="vx-col sm:w-1/3 w-full">
            <vs-button class="mr-3 mb-2" width="100%" @click="saveWorkStatus()">Kaydet</vs-button>
          </div>
        </div>
        <vs-table
          ref="table"
          width="100%"
          height="80%"
          single
          v-model="selected"
          max-items="6"
          pagination
          :data="workStatutes"
        >
          <template slot="thead">
            <vs-th sort-key="id">Kod</vs-th>
            <vs-th sort-key="name">Ad</vs-th>
            <vs-th sort-key="id">İşlem</vs-th>
          </template>

          <template slot-scope="{ data }">
            <tbody>
              <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
                <vs-td>
                  <p class="product-name font-medium truncate">{{ tr.id }}</p>
                </vs-td>

                <vs-td>
                  <p class="product-category">{{ tr.name }}</p>
                </vs-td>
                <vs-td>
                  <div class="flex flex-wrap">
                    <vx-tooltip text="Durum Sil">
                      <vs-button
                        style="margin-left: 5px"
                        radius
                        color="danger"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-trash"
                        @click="deleteWorkStat(tr.id)"
                      ></vs-button>
                    </vx-tooltip>
                    <vx-tooltip text="Durum Güncelle">
                      <vs-button
                        style="margin-left: 5px"
                        radius
                        color="danger"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-edit"
                        @click="updateWorkStat(tr)"
                      ></vs-button>
                    </vx-tooltip>
                  </div>
                </vs-td>
              </vs-tr>
            </tbody>
          </template>
        </vs-table>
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
  DxPaging,
  DxTotalItem,
  DxSummary,
  DxGroupItem,
  DxSortByGroupSummaryInfo
} from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import saveAs from "file-saver";
import DxButton from "devextreme-vue/button";
import GraphicAdded from "../cusomview/graphicAdded";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import vSelect from "vue-select";
import notify from "devextreme/ui/notify";
import moment from "moment";
import Datepicker from "vuejs-datepicker";
var emitter = require("tiny-emitter/instance");
import contextMenu from "../ui-elements/MixingMenu";
import flatPickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import { Turkish } from "flatpickr/dist/l10n/tr.js";
import * as lang from "vuejs-datepicker/src/locale";
import etiketServisi from "../../etiketServisi.js";
import yaziciServisi from "../../yaziciServisi";
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxPopup,
    DxScrollView,
    Datepicker,

    DxButton,
    DxDataGrid,
    DxColumn,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    "v-select": vSelect,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    "grp-added": GraphicAdded,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxTotalItem,
    DxSummary,
    DxGroupItem,
    DxSortByGroupSummaryInfo,
    flatPickr
  },
  data() {
    return {
      showPagination: false,
      showPaginationWork: false,
      showWorkStatus: false,
      lastPagination: 30,
      languages: lang,
      // use prop 'comp', don't redeclare in data
      columns: null,
      selectedCustomer: [],
      dataSource: [],
      dataSub: null,
      openCustomer: false,
      openCustomerSelect: false,
      isMaster: false,
      selected: null,
      selectedMusteri: null,
      taskEndPopup: false,
      selectedEndTask: [],
      status: [],
      todoStatutes: [],
      workStatutes: [],
      customer: null,
      specialCustomer: null,
      todoMood: false,
      workMood: false,
      sureC_STAT: "",
      showTodoStatus: false,
      pageSizes: [10, 25, 50, 100, 500],
      selectedStatus: [],

      allowRowAlternative: true,
      editCount: false,
      editTodo: false,
      editWork: false,
      editWorkStatus: false,
      selectedEditWork: false,
      selectedTodo: [],
      selectedWork: [],
      selectedCount: [],
      statName: "",
      configdateTimePicker: {
        enableTime: true,
        dateFormat: "Y-m-d H:i",
        locale: Turkish
      },
      filters: [],
      gridHeight: 400,
      gridResizeHandler: null,
      contentAreaObserver: null,
    };
  },
  watch: {
    selected: function(val, old) {
      if (val != null) {
        this.openCustomerSelect = false;
        this.selectedCustomer.customerName = val.AD;
      }
    }
  },
  methods: {
    updateGridHeight() {
      this.$nextTick(() => {
        requestAnimationFrame(() => {
          const gridWrapper = this.$refs.gridWrapper;
          if (!gridWrapper) return;

          const contentArea = gridWrapper.closest(".content-area__content");
          if (!contentArea) {
            this.gridHeight = Math.max(window.innerHeight - 200, 200);
            return;
          }

          const contentRect = contentArea.getBoundingClientRect();
          const gridRect = gridWrapper.getBoundingClientRect();
          const usedAbove = gridRect.top - contentRect.top;

          let ancestorSpacing = 0;
          let parent = gridWrapper.parentElement;
          while (parent && parent !== contentArea) {
            const style = window.getComputedStyle(parent);
            ancestorSpacing += parseFloat(style.marginBottom) || 0;
            ancestorSpacing += parseFloat(style.paddingBottom) || 0;
            parent = parent.parentElement;
          }

          this.gridHeight = Math.max(
            Math.floor(
              contentArea.clientHeight - usedAbove - ancestorSpacing - 8
            ),
            200
          );
        });
      });
    },
    observeContentArea() {
      const gridWrapper = this.$refs.gridWrapper;
      if (!gridWrapper || typeof ResizeObserver === "undefined") return;

      const contentArea = gridWrapper.closest(".content-area__content");
      if (!contentArea) return;

      this.contentAreaObserver = new ResizeObserver(() => {
        this.updateGridHeight();
      });
      this.contentAreaObserver.observe(contentArea);
    },
    isManualListGrid() {
      if (this.comp.key == "MagazaGecmisSiparisler") {
        return false;
      }
      return this.comp.componentType == 4 || this.comp.componentType == 12;
    },
    parseColumnSetting(text) {
      if (!text) {
        return null;
      }
      try {
        return JSON.parse(text);
      } catch (error) {
        return eval(text);
      }
    },
    onToolbarPreparing(e) {
      if (!this.isManualListGrid()) {
        return;
      }

      const exportIndex = e.toolbarOptions.items.findIndex(
        (item) => item.name === "exportButton"
      );
      const listeleItem = {
        location: "after",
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
          onClick: () => this.listele(),
        },
      };

      if (exportIndex >= 0) {
        e.toolbarOptions.items.splice(exportIndex, 0, listeleItem);
      } else {
        e.toolbarOptions.items.push(listeleItem);
      }
    },
    async loadColumnsFromSetting() {
      if (this.comp.settingText) {
        this.columns = this.parseColumnSetting(this.comp.settingText);
        return;
      }

      try {
        const response = await this.$http.get(
          "v1/UserSetting/GetSettingByComponentKey?componentKey=" + this.comp.key
        );
        if (response.status == 200 && response.data.data.settingText) {
          this.columns = this.parseColumnSetting(response.data.data.settingText);
        }
      } catch (error) {}
    },
    async loadFilterConfig() {
      this.$vs.loading();
      try {
        const response = await this.$http.get(this.url);
        this.columns = eval(response.data.data.userSetting);
        const fs = eval(response.data.data.componentFilters);
        this.filters = fs.sort((a, b) => a.index - b.index);

        for (let f of this.filters) {
          if (f.dataUrl != undefined && f.dataUrl != null) {
            const dataResponse = await this.$http.get(f.dataUrl);
            f.data = JSON.parse(dataResponse.data.data.dataJson);
          }
        }
      } finally {
        this.$vs.loading.close();
      }
    },
    async listele() {
      if (this.comp.componentType == 12) {
        await this.applyFilter();
        return;
      }
      if (this.comp.key == "MagazaGecmisSiparisler") {
        await this.MagazaSiparisListele();
        return;
      }
      await this.initData();
    },
    async evrakYazdir(data) {
      emitter.emit("EvrakYazdirAc", this.comp.key);

      yaziciServisi.evrakSec(
        data.key, //evrakno
        "",
        "",
        "",
        "",
        "pasif",
        ""
      );
    },
    magazaGecmisSiparisSec(data) {
      emitter.emit("SayfaDegis", 0);

      emitter.emit("MagazaGecmisSiparisYukle", data.data.SubItems);
    },
    async magazaGecmisSiparisSil(data) {
      this.$vs.loading();
      var sipKod = data.data.SiparisKod;
      try {
        var response = await this.$http.get(
          "v2/Magaza/SiparisleriSil?siparisKodu=" + sipKod
        );
      } catch {}
      await this.MagazaSiparisListele();
      this.$vs.loading.close();
    },
    openEdit(data) {
      this.selected = data.data;
      this.selected = {
        id: null,
        secondaryId: 0,
        customerName: "",
        printSize: "",
        printRate: "",
        colorQuantity: 0,
        blaceCode: "",
        colors: "",
        colorC: false,
        colorM: false,
        colorY: false,
        colorK: false,
        notes: "",
        productName: "",
        customerMoldCode: "",
        modifiedUser: ""
      };
      this.selected.id = data.data.Id;
      this.selected.secondaryId = data.data.SecondaryId;
      this.selected.customerName = data.data.CustomerName;
      this.selected.printSize = data.data.PrintSize;
      this.selected.printRate = data.data.PrintRate;
      this.selected.colorQuantity = data.data.ColorQuantity;
      this.selected.blaceCode = data.data.BlaceCode;
      this.selected.colors = data.data.Colors;
      this.selected.colorC = data.data.ColorC;
      this.selected.colorM = data.data.ColorM;
      this.selected.colorY = data.data.ColorY;
      this.selected.colorK = data.data.ColorK;
      this.selected.notes = data.data.Notes;
      this.selected.productName = data.data.ProductName;
      this.selected.customerMoldCode = data.data.CustomerMoldCode;
      this.selected.modifiedUser = data.data.ModifiedUser;
      this.openCustomer = true;
    },
    addedCrm(status) {
      this.openCustomer = false;
      this.initData();
    },
    onExporting(e) {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Data");
      exportDataGrid({
        component: e.component,
        worksheet: worksheet,
        autoFilterEnabled: true
      }).then(function() {
        workbook.xlsx.writeBuffer().then(function(buffer) {
          saveAs(
            new Blob([buffer], {
              type: "application/octet-stream"
            }),
            "DataGrid.xlsx"
          );
        });
      });
      e.cancel = true;
    },
    printPage(data) {
      localStorage.setItem("PrintingData", JSON.stringify(data.data));
      let routeData = this.$router.resolve({
        name: "printer"
      });
      window.open(routeData.href, "_blank");
    },
    editCounting(data) {
      this.selectedCount = data.data;
      this.editCount = true;
    },
    showTodoStats() {
      this.showTodoStatus = true;
    },
    showWorkStats() {
      this.showWorkStatus = true;
    },
    async editTodoClick(data) {
      this.selectedTodo = data.data;
      this.selectedStatus = this.todoStatutes.filter(
        s => s.id == this.selectedTodo.Status.Id
      )[0];

      this.selectedTodo.StatusId = this.selectedStatus.id;

      this.editTodo = true;
    },
    async editWorkClick(data) {
      this.selectedWork = data.data;
      // this.selectedStatus = this.todoStatutes.filter(
      //   (s) => s.id == this.selectedTodo.Status.Id
      // )[0];

      // this.selectedTodo.StatusId = this.selectedStatus.id;

      this.editWork = true;
    },
    async editWorkVerifyClick(data) {
      this.selectedWork = data.data;
      if (this.selectedWork.WorkVerify === false) {
        this.selectedWork.WorkVerify = true;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);

        this.initData();
        notify("İş Onayı Güncellendi.", "success", 1000);
      } else {
        this.selectedWork.WorkVerify = false;
        await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);

        this.initData();
        notify("İş Onayı Güncellendi.", "success", 1000);
      }
    },
    async saveUpdateTodo() {
      this.$vs.loading();
      this.selectedTodo.StatusId = this.selectedStatus.id;
      this.selectedTodo.Status = null;
      await this.$http.post("v2/ToDo/UpdateToDoWork", this.selectedTodo);
      this.editTodo = false;
      this.initData();

      notify("İş Güncellendi.", "success", 1000);
    },
    async saveUpdateWork() {
      //this.$vs.loading();
      //this.selectedWork.StatusId = this.selectedStatus.id;
      //this.selectedTodo.Status = null;
      await this.$http.post("v2/SpecialWork/UpdateWork", this.selectedWork);
      this.editWork = false;
      //this.initData();
      notify("İş Güncellendi.", "success", 1000);
    },
    async saveUpdateWorkStatus() {
      this.$vs.loading();
      await this.$http.post(
        "v2/SpecialWork/UpdateStatus",
        this.selectedEditWork
      );
      this.editWorkStatus = false;
      this.initData();

      notify("Proje Güncellendi.", "success", 1000);
    },
    async saveTodoStatus() {
      if (this.statName == null || this.statName == "") {
        notify("İş durumu adı zorunludur.", "error", 1000);
        return;
      }
      this.showTodoStatus = false;

      this.$vs.loading();

      var response = await this.$http.post("v2/ToDo/CreateToDoStatus", {
        Name: this.statName
      });
      this.statName = "";
      this.initData();
    },
    async saveWorkStatus() {
      if (this.statName == null || this.statName == "") {
        notify("Proje adı zorunludur.", "error", 1000);
        return;
      }
      this.showWorkStatus = false;

      this.$vs.loading();

      var response = await this.$http.post("v2/SpecialWork/CreateStatus", {
        Name: this.statName
      });
      this.statName = "";
      this.initData();
    },
    openCustomerPopup() {
      this.openCustomerSelect = true;
    },
    async getCustomers() {
      this.$vs.loading();
      var response = await this.getDatawithServer("GetCustomers");
      this.customer = JSON.parse(response.data.data.dataJson);
      this.$vs.loading.close();
    },
    async getDatawithServer(code) {
      var response = await this.$http.get("v1/Dynamic/GetAll?queryKey=" + code);
      return response;
    },
    async updateCounting() {
      this.$vs.loading();
      await this.$http.post(
        "v2/Counting/EditCounting?countingId=" + this.selectedCount.Id,
        {
          name: this.selectedCount.Name,
          endTime: new Date(this.selectedCount.EndTime).toJSON(),
          isVisible: this.selectedCount.IsVisible
        }
      );

      this.initData();
      setTimeout(() => {
        this.$vs.loading.close();
      }, 0);

      notify("Sayım Güncellendi.", "success", 1000);
    },
    async startCounting(data) {
      this.$vs.loading();
      await this.$http.get(
        "v2/Counting/StartCounting?countingId=" + data.data.Id
      );
      this.initData();
      setTimeout(() => {
        this.$vs.loading.close();
      }, 0);

      notify("Sayım Başlatıldı.", "success", 1000);
    },
    async stopCounting(data) {
      this.$vs.loading();
      await this.$http.get(
        "v2/Counting/StopCounting?countingId=" + data.data.Id
      );
      this.initData();
      setTimeout(() => {
        this.$vs.loading.close();
      }, 0);

      notify("Sayım Durduruldu.", "success", 1000);
    },
    async reloadCounting(data) {
      this.$vs.loading();
      await this.$http.get(
        "v2/Counting/ReLoadDataCounting?countingId=" + data.data.Id
      );
      this.initData();
      setTimeout(() => {
        this.$vs.loading.close();
      }, 0);

      notify("Sayım Yeniden Yüklendi.", "success", 1000);
    },
    async deleteCounting(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sayım Silme`,
        text: "Sayımı silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/Counting/DeleteCounting?countingId=" + data.data.Id
          );
          this.initData();
          setTimeout(() => {
            this.$vs.loading.close();
          }, 0);

          notify("Sayım Silindi.", "success", 1000);
        }
      });
    },
    async deleteTodo(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İş Silme`,
        text: "İşi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/ToDo/DeleteToDoWork?id=" + data.data.Id
          );
          this.initData();

          notify("İş Silindi.", "success", 1000);
        }
      });
    },
    async deleteWork(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İş Silme`,
        text: "İşi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/SpecialWork/DeleteWork?id=" + data.data.Id
          );
          this.initData();

          notify("İş Silindi.", "success", 1000);
        }
      });
    },
    async deleteTodoStat(data) {
      this.showTodoStatus = false;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Durum Silme`,
        text: "Durumu silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/ToDo/DeleteToDoStatus?id=" + data
          );

          this.initData();

          notify("Durum Silindi.", "success", 1000);
        }
      });
    },
    async deleteWorkStat(data) {
      this.showWorkStatus = false;
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Proje Silme`,
        text: "Projeyi silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          var response = await this.$http.get(
            "v2/SpecialWork/DeleteStatus?id=" + data
          );

          this.initData();

          notify("Proje Silindi.", "success", 1000);
        }
      });
    },
    async updateWorkStat(data) {
      this.editWorkStatus = true;
      this.selectedEditWork = data;
    },
    async showCountingDetail(data) {
      let routeData = this.$router.resolve({
        name: "countingResult",
        query: { Id: data.data.Id }
      });
      window.open(routeData.href, "_blank");
    },
    async showCountingSum(data) {
      let routeData = this.$router.resolve({
        name: "countingSumResult",
        query: { Id: data.data.Id }
      });
      window.open(routeData.href, "_blank");
    },

    async mukayeseListesiAc(data) {
      let routeData = this.$router.resolve({
        name: "mukayeseListesi",
        query: { Id: data.data.Id }
      });
      window.open(routeData.href, "_blank");
    },
    async removeTask(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Sipariş Silme`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var response = await this.$http.get(
            "v1/Graphic/Delete/" + data.data.Id
          );
          this.initData();
        }
      });
    },
    async saveLayout(state) {
      state.columns.forEach(element => {
        var column_custom_ref = this.columns.filter(
          x => x.dataField == element.dataField
        )[0];
        if (column_custom_ref.cellTemplate != null)
          element.cellTemplate = column_custom_ref.cellTemplate;
        if (column_custom_ref.format != null)
          element.format = column_custom_ref.format;
        if (column_custom_ref.minWidth != null)
          element.minWidth = column_custom_ref.minWidth;
        if (column_custom_ref.maxWidth != null)
          element.maxWidth = column_custom_ref.maxWidth;
        if (column_custom_ref.caption != null)
          element.caption = column_custom_ref.caption;
      });

      for (var i = 0; i < this.columns.length; i++) {
        if (this.columns[i].allowEditing != undefined) {
          var satir = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
          );

          if (satir != null) {
            satir[0].allowEditing = this.columns[i].allowEditing;
          }
        }
        if (this.columns[i].cssClass != undefined) {
          var satircss = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].cssClass = this.columns[i].cssClass;
          }
        }
        if (this.columns[i].groupCellTemplate != undefined) {
          var satircss = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
          );

          if (satircss != null) {
            satircss[0].groupCellTemplate = this.columns[i].groupCellTemplate;
          }
        }
        if (this.columns[i].dataType == "number") {
          var ss = state.columns.filter(
            s => s.dataField == this.columns[i].dataField
          );

          if (ss != null) {
            ss[0].summaryType = "sum";
          }
        }
      }

      var compId = this.comp.key; //this.$route.params.paramsId;
      var request = {
        userId: "0",
        componentKey: compId,
        settingText: JSON.stringify(state.columns)
      };
      //console.log(request.settingText);
      var response = await this.$http.post(
        "v1/UserSetting/AddSettingByComponent",
        request
      );
    },
    async pagination(page) {
      var newUrl = this.url.replace(this.lastPagination, page);
      this.lastPagination = page;
      this.url = newUrl;
      this.initData();
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async applyFilter() {
      var formattedFilters = {};
      for (let f of this.filters) {
        if (f.requ) {
          if (f.value.length < 1) {
            this.$vs.notify({
              title: "Uyarı",
              text: "Zorunlu alanları doldurunuz.",
              color: "warning"
            });
            return;
          }
        }
        if (f.type == "date") {
          formattedFilters[f.name] = this.formatDate(f.value);
        } else if (f.type == "check") {
          if (f.value == true) {
            formattedFilters[f.name] = "1";
          } else {
            formattedFilters[f.name] = "0";
          }
        } else {
          formattedFilters[f.name] = f.value;
        }
      }

      var newUrl = this.url.replace(
        "JsonParams=",
        "JsonParams=" + JSON.stringify(formattedFilters)
      );
      this.$vs.loading();
      var response = await this.$http.get(newUrl);
      await this.procData(response);
    },
    async MagazaSiparisListele() {
      this.$vs.loading();
      var response = await this.$http.get(this.url);
      await this.procData(response);
      this.$vs.loading.close();
    },
    async initPage() {
      var compId = this.$route.params.paramsId;
      if (compId == "GetOpenOrders") {
        this.allowRowAlternative = false;
      }

      if (compId == "GetGraphics") {
        this.showPagination = true;
      }
      if (compId == "SpecialGetWork") {
        this.showPaginationWork = true;
      }

      if (this.comp.key == "MagazaGecmisSiparisler") {
        return;
      }

      if (this.isManualListGrid()) {
        this.dataSource = [];
        if (this.comp.componentType == 12) {
          await this.loadFilterConfig();
        } else {
          await this.loadColumnsFromSetting();
        }
        return;
      }

      await this.initData();
    },
    async initData() {
      var compId = this.$route.params.paramsId;
      if (compId == "GetOpenOrders") {
        this.allowRowAlternative = false;
      }

      if (compId == "GetGraphics") {
        this.showPagination = true;
      }
      if (compId == "SpecialGetWork") {
        this.showPaginationWork = true;
      }

      if (this.comp.key == "MagazaGecmisSiparisler") {
      } else {
        this.$vs.loading();
        //console.log(this.url);
        var response = await this.$http.get(this.url);
        // console.log(response);
        await this.procData(response);
      }
    },
    async procData(response) {
      this.columns = eval(response.data.data.userSetting);
      this.dataSource = JSON.parse(response.data.data.dataJson);

      if (this.comp.componentType == 12) {
        var fs = eval(response.data.data.componentFilters);
        this.filters = fs.sort((a, b) => a.index - b.index);

        for (let f of this.filters) {
          if (f.dataUrl != undefined && f.dataUrl != null) {
            let dataResponse = await this.$http.get(f.dataUrl);
            f.data = JSON.parse(dataResponse.data.data.dataJson);
          }
        }
      }

      if (window.location.pathname.indexOf("Todo") !== -1) {
        this.todoMood = true;
        var responseStatutes = await this.$http.get("v2/ToDo/GetToDoStatuses");
        this.todoStatutes = responseStatutes.data;
      }
      if (window.location.pathname.indexOf("Special") !== -1) {
        this.workMood = true;
        var responseStatutes = await this.$http.get(
          "v2/SpecialWork/GetStatuses"
        );
        this.workStatutes = responseStatutes.data;
      }

      this.$vs.loading.close();
      this.updateGridHeight();
    }
  },
  async created() {
    await this.initPage();
  },
  mounted() {
    this.updateGridHeight();
    this.observeContentArea();
    this.gridResizeHandler = () => this.updateGridHeight();
    window.addEventListener("resize", this.gridResizeHandler);
  },
  beforeDestroy() {
    if (this.gridResizeHandler) {
      window.removeEventListener("resize", this.gridResizeHandler);
    }
    if (this.contentAreaObserver) {
      this.contentAreaObserver.disconnect();
    }
  },
};
</script>

<style scoped>
.options {
  padding: 20px;
  margin-top: 20px;

  background-color: rgba(191, 191, 191, 0.15);
}

.caption {
  font-size: 18px;
  font-weight: 500;
}

.option {
  width: 33%;
  display: inline-flex;
  margin-top: 10px;
}
</style>
<style>
.vs--searchable .vs__dropdown-toggle {
  cursor: text;
  background-color: white !important;
}
.v-select .vs__dropdown-toggle {
  padding: 0.59px 0 4px 0;
  background-color: white;
}
.req {
  color: red;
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
</style>
