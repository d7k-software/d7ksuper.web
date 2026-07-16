<template>
  <div id="ic-satin-alma-talebi-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <div class="vx-row">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="IlkEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              icon="icon-chevrons-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="SonEvrakaGit"
            ></vs-button>
          </div>
        </div>
        <div class="vx-row" style="margin-top: 3% !important">
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-left"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirOncekiEvrakaGit"
            ></vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-6/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="#ff7c00"
              icon="icon-chevron-right"
              icon-pack="feather"
              class="lg:w-full"
              @click="BirSonrakiEvrakaGit"
            ></vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row" style>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              <small>{{ $t("icSatinAlmaTalebi.buttons.newRequest") }}</small>
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="orange"
              class="w-full"
              style="height: 83px; padding: 0"
              @click="satirEkle('')"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              <small>{{ $t("icSatinAlmaTalebi.buttons.addRow") }}</small>
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="success"
              class="w-full"
              style="height: 83px; padding: 0"
              @click="kaydet"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />
              <small>{{ $t("icSatinAlmaTalebi.buttons.save") }}</small>
            </vs-button>
          </div>
          <div
            class="vx-col w-full lg:w-3/12"
            style="padding-left: 3px; padding-right: 3px"
          >
            <vs-button
              color="danger"
              class="w-full"
              style="height: 83px !important; padding: 0"
              @click="EvrakSil"
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />
              <small>{{ $t("icSatinAlmaTalebi.buttons.delete") }}</small>
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-9/12 ic-satin-alma-talebi-form-panel">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <small class="kriter-label">{{
              $t("icSatinAlmaTalebi.labels.requestNo")
            }}</small>
            <div class="kriter-input-wrap kriter-input-wrap--readonly">
              <vs-input
                disabled
                label
                class="w-full kriter-input"
                v-model="STOK47E.EVRAKNO"
              />
            </div>
          </div>

          <div class="vx-col w-full lg:w-4/12">
            <small
              class="kriter-label"
              :class="{
                'kriter-label-error': isKriterLabelError('CODEDBOLUM'),
              }"
              >{{ $t("icSatinAlmaTalebi.labels.requestingDepartment") }}</small
            >
            <div
              class="kriter-input-wrap kriter-select-wrap kriter-select-wrap--prepend"
            >
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          $t('icSatinAlmaTalebi.popups.requestedDepartments'),
                          'GECOUST',
                          'DEPT',
                          talepEdenBolum
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="talepEdenBolum"
                  autocomplete
                  class="selectExample kriter-select"
                  label
                  v-model="STOK47E.CODEDBOLUM"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in talepEdenBolum"
                  />
                </vs-select>
              </vx-input-group>
              <button
                v-if="hasDepoKriter(STOK47E.CODEDBOLUM)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('icSatinAlmaTalebi.labels.clear')"
                @click="clearKriter('CODEDBOLUM')"
              >
                ×
              </button>
            </div>
          </div>

          <div class="vx-col w-full lg:w-5/12">
            <small
              class="kriter-label"
              :class="{
                'kriter-label-error': isKriterLabelError('secilenPersonel'),
              }"
              >{{ $t("icSatinAlmaTalebi.labels.requestingPerson") }}</small
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="kriter-v-select"
                :filterable="false"
                :options="personeller"
                v-model="secilenPersonel"
                :getOptionLabel="(personeller) => personeller.AD"
                @search="personelonSearch"
              >
                <template slot="no-options">{{
                  $t("icSatinAlmaTalebi.placeholders.searchPerson")
                }}</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center m-0">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center m-0">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>
        </div>
        <div class="vx-row ic-satin-alma-talebi-kriter-row">
          <div class="vx-col sm:w-4/12 w-full">
            <small class="kriter-label">{{
              $t("icSatinAlmaTalebi.labels.groupCode1")
            }}</small>
            <div
              class="kriter-input-wrap kriter-select-wrap kriter-select-wrap--prepend"
            >
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          $t('icSatinAlmaTalebi.popups.groupCodes1'),
                          'GECOUST',
                          'S47GK1',
                          talepCinsi
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="talepCinsi"
                  autocomplete
                  class="selectExample kriter-select"
                  label
                  v-model="grupKodlar.GK_1"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in talepCinsi"
                  />
                </vs-select>
              </vx-input-group>
              <button
                v-if="hasDepoKriter(grupKodlar.GK_1)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('icSatinAlmaTalebi.labels.clear')"
                @click="clearKriter('GK_1')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-4/12 w-full">
            <small class="kriter-label">{{
              $t("icSatinAlmaTalebi.labels.groupCode2")
            }}</small>
            <div
              class="kriter-input-wrap kriter-select-wrap kriter-select-wrap--prepend"
            >
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a href="#" class="flex items-center text-sm">
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="satinAlmaSorumlu"
                  autocomplete
                  class="selectExample kriter-select"
                  label
                  v-model="grupKodlar.GK_2"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in satinAlmaSorumlu"
                  />
                </vs-select>
              </vx-input-group>
              <button
                v-if="hasDepoKriter(grupKodlar.GK_2)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('icSatinAlmaTalebi.labels.clear')"
                @click="clearKriter('GK_2')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col sm:w-4/12 w-full">
            <small class="kriter-label">{{
              $t("icSatinAlmaTalebi.labels.groupCode3")
            }}</small>
            <div
              class="kriter-input-wrap kriter-select-wrap kriter-select-wrap--prepend"
            >
              <vx-input-group
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc(
                          $t('icSatinAlmaTalebi.popups.groupCodes3'),
                          'GECOUST',
                          'S47GK3',
                          satinAlmaTalebi
                        )
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="satinAlmaTalebi"
                  autocomplete
                  class="selectExample kriter-select"
                  v-model="grupKodlar.GK_3"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD"
                    v-for="(item, index) in satinAlmaTalebi"
                  />
                </vs-select>
              </vx-input-group>
              <button
                v-if="hasDepoKriter(grupKodlar.GK_3)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('icSatinAlmaTalebi.labels.clear')"
                @click="clearKriter('GK_3')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-0 ic-satin-alma-talebi-kriter-row">
      <div class="vx-col sm:w-6/12 w-full">
        <label class="kriter-label">{{
          $t("icSatinAlmaTalebi.labels.note1")
        }}</label>
        <div class="kriter-input-wrap">
          <vs-input
            v-model="STOK47E.SIPLEILGILINOTLAR_1"
            label
            class="w-full kriter-input"
            autocomplete="nope"
          />
          <button
            v-if="hasTextKriter(STOK47E.SIPLEILGILINOTLAR_1)"
            type="button"
            class="kriter-clear-btn"
            :title="$t('icSatinAlmaTalebi.labels.clear')"
            @click="clearKriter('SIPLEILGILINOTLAR_1')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col sm:w-6/12 w-full">
        <label class="kriter-label">{{
          $t("icSatinAlmaTalebi.labels.approvalStatus")
        }}</label>
        <div class="kriter-input-wrap kriter-input-wrap--readonly">
          <vs-input
            disabled
            label
            class="w-full kriter-input kriter-input--onay-durum"
            v-model="STOK47E.ONAY_DURUM"
          />
        </div>
      </div>
    </div>

    <div class="vx-row mt-2">
      <div class="vx-col w-full">
        <div ref="gridWrapper" class="w-full">
          <DxDataGrid
            ref="dataGrid"
            id="gridContainer"
            :data-source="dataSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="50"
            :row-alternation-enabled="false"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :word-wrap-enabled="true"
            :show-row-lines="true"
            @editorPreparing="onEditorPreparing"
            :height="gridHeight"
            :columns="columns"
            @option-changed="onOptionChanged"
            @context-menu-preparing="onContextMenuPreparing"
          >
            <DxStateStoring
              :enabled="true"
              type="custom"
              :custom-load="loadLayout"
              :custom-save="saveLayout"
            />
            <DxEditing
              :allow-updating="true"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxPaging :enabled="false" />
            <DxColumn
              data-field="ID"
              :caption="$t('icSatinAlmaTalebi.columns.id')"
              :visible="false"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxColumn
              :width="70"
              :caption="$t('icSatinAlmaTalebi.columns.openClosed')"
              :allow-editing="true"
              cell-template="settingTemplate"
            ></DxColumn>
            <template #settingTemplate="{ data }">
              <div class="vx-row">
                <div
                  class="w-full"
                  style="padding-left: 7px; padding-right: 7px"
                >
                  <vs-select
                    autocomplete
                    class="w-full"
                    v-model="data.data.ACIKKAPALI"
                    size="small"
                  >
                    <vs-select-item :value="'A'" text="A" />
                    <vs-select-item :value="'K'" text="K" />
                  </vs-select>
                </div>
              </div>
            </template>

            <DxColumn
              :width="180"
              data-field="KOD"
              :caption="$t('icSatinAlmaTalebi.columns.stockCode')"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="260"
              data-field="KOD_STOK00_AD"
              :caption="$t('icSatinAlmaTalebi.columns.stockName')"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="280"
              data-field="NOTE0"
              :caption="$t('icSatinAlmaTalebi.columns.description')"
              :allow-editing="true"
              cssClass="ColumnsAutomatic"
            ></DxColumn>
            <DxColumn
              :width="260"
              data-field="NONSTOK_AD"
              :caption="$t('icSatinAlmaTalebi.columns.nonStockProductName')"
              :allow-editing="true"
              cssClass="ColumnsAutomatic"
            />
            <DxColumn
              :width="120"
              data-field="SF_MIKTAR"
              :caption="$t('icSatinAlmaTalebi.columns.quantity')"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              cssClass="ColumnsAutomatic"
            ></DxColumn>
            <DxColumn
              :width="80"
              data-field="SF_SF_UNIT"
              :caption="$t('icSatinAlmaTalebi.columns.unit')"
              :allow-editing="false"
            />
            <DxColumn
              :width="140"
              data-field="RTALEPEDILENTESTARIH"
              :caption="$t('icSatinAlmaTalebi.columns.deliveryDate')"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="true"
              :visible="true"
              cssClass="ColumnsAutomatic"
            />
            <DxColumn
              :width="140"
              data-field="ORDERTYPE"
              :caption="$t('icSatinAlmaTalebi.columns.requestType')"
              :allow-editing="true"
              cssClass="ColumnsAutomatic"
            >
              <DxLookup
                :data-source="talepTurleri"
                value-expr="KOD"
                display-expr="KOD"
              />
            </DxColumn>

            <DxColumn
              :width="100"
              data-field="SATISSIPNO"
              :caption="$t('icSatinAlmaTalebi.columns.salesOrderNo')"
              :allow-editing="true"
            />
            <DxColumn
              :width="100"
              data-field="DEFAULT_SUPPLIER"
              :caption="$t('icSatinAlmaTalebi.columns.defaultSupplier')"
              :allow-editing="false"
            />

            <DxColumn
              data-field="PROJENO"
              :caption="$t('icSatinAlmaTalebi.columns.project')"
              :width="200"
              cssClass="ColumnsAutomatic"
            >
              <DxLookup
                :data-source="projeler"
                value-expr="EVRAKNO"
                display-expr="ACIKLAMA"
              />
            </DxColumn>
            <!-- :editor-options="dateEditorOptions" -->
            <DxColumn
              :width="110"
              :fixed="true"
              fixedPosition="right"
              :caption="$t('icSatinAlmaTalebi.columns.actions')"
              alignment="right"
              cell-template="duzenleSatir"
            />
            <template #duzenleSatir="{ data }">
              <div
                class="vx-row"
                style="margin: auto; width: 120px; float: left"
              >
                <vx-tooltip
                  :text="$t('icSatinAlmaTalebi.tooltips.cancelRow')"
                  style="margin-left: 5px; margin-right: 5px"
                >
                  <vs-button
                    radius
                    size="small"
                    alignment="cener"
                    color="danger"
                    @click="satirİptal(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  ></vs-button>
                </vx-tooltip>
              </div>
            </template>
          </DxDataGrid>
        </div>
      </div>
    </div>

    <grup-popup
      class="holamundo"
      :title="aktifPopupBaslik"
      :tabloAdi="aktifPopupTablo"
      :kosul="aktifPopupEvrakNo"
      :veriler="aktifPopupVeriler"
      :active.sync="aktifPopupAc"
      @veridegisimiemit="veridegisimi"
    />

    <vs-popup
      style="z-index: 10 !important"
      class="holamundo"
      :title="$t('icSatinAlmaTalebi.popups.stockCardSelection')"
      :active.sync="popupAdd"
    >
      <div class="vx-row mt-3">
        <div class="vx-col w-full lg:w-6/12"></div>

        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            icon-pack="feather"
            class="w-full"
            @click="popupUrunGoster"
            >{{ $t("icSatinAlmaTalebi.buttons.add") }}</vs-button
          >
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            :label="$t('icSatinAlmaTalebi.labels.searchProduct')"
            v-model="urunsearchInput"
          />
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="urunler"
            :show-borders="true"
            :show-row-lines="true"
            :remote-operations="false"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            @selection-changed="onSelectionChanged"
            height="65vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxPaging :enabled="true" />
            <DxHeaderFilter :visible="false" />
            <DxFilterRow :visible="true" />
            <DxPager
              :show-page-size-selector="true"
              :allowed-page-sizes="pageSizes"
              :show-info="true"
            />
            <DxColumn
              data-field="ID"
              :caption="$t('icSatinAlmaTalebi.columns.id')"
              :visible="false"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              :width="80"
              data-field="PICTURE"
              :caption="$t('icSatinAlmaTalebi.columns.image')"
              :allow-editing="false"
              cellTemplate="pictureTemplate"
              :visible="true"
            ></DxColumn>
            <template #pictureTemplate="{ data }">
              <div class="row">
                <div class="vx-col w-full d-flex justify-content-center">
                  <!-- :src="data.data.PICTURE" -->
                  <img
                    :src="getImageUrl(data.data.PICTURE)"
                    style="height: 50px; float: center"
                    @error="setDefaultIcon"
                    @click="viewImage(data.data.PICTURE)"
                  />
                </div>
              </div>
            </template>

            <DxColumn
              cssClass="ColumnsColor"
              :width="110"
              data-field="KOD"
              :caption="$t('icSatinAlmaTalebi.columns.code')"
              alignment="right"
            ></DxColumn>

            <DxColumn
              :width="200"
              data-field="AD"
              :caption="$t('icSatinAlmaTalebi.columns.name')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD2"
              :caption="$t('icSatinAlmaTalebi.columns.name2')"
              :allow-editing="false"
            />
            <DxColumn
              :width="90"
              data-field="IUNIT"
              :allow-editing="false"
              :caption="$t('icSatinAlmaTalebi.columns.unit')"
            ></DxColumn>

            <DxColumn
              :width="90"
              data-field="GK_4_AD"
              :allow-editing="false"
              :caption="$t('icSatinAlmaTalebi.columns.gk4')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_1_AD"
              :allow-editing="false"
              :caption="$t('icSatinAlmaTalebi.columns.gk1')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_2_AD"
              :allow-editing="false"
              :caption="$t('icSatinAlmaTalebi.columns.gk2')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_3_AD"
              :allow-editing="false"
              :caption="$t('icSatinAlmaTalebi.columns.gk3')"
            ></DxColumn>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 100 !important"
      class="holamundo"
      :title="$t('icSatinAlmaTalebi.popups.productImage')"
      height="auto"
      :active.sync="popupImage"
    >
      <div class="vx-row">
        <div class="vx-col sm:w-3/12 w-full"></div>
        <div class="vx-col sm:w-6/12 w-full flex justify-center">
          <img
            :src="getImageUrl(Image)"
            @error="setDefaultIcon"
            style="height: auto; max-height: 600px"
          />
        </div>
        <div class="vx-col sm:w-3/12 w-full"></div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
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
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { DxPopup } from "devextreme-vue/popup";
import { DxScrollView } from "devextreme-vue/scroll-view";
import DxButton from "devextreme-vue/button";
import DxCheckBox from "devextreme-vue/check-box";
import * as lang from "vuejs-datepicker/src/locale";
import "flatpickr/dist/flatpickr.css";
import DxDateBox from "devextreme-vue/date-box";
import DatePicker from "vue2-datepicker";
import "vue2-datepicker/index.css";
import DateBox from "devextreme/ui/date_box";
import notify from "devextreme/ui/notify";
import moment from "moment";
import GrupPopup from "../grupPopup.vue";
import DxList from "devextreme-vue/list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import Field from "./customSelect/Field";
import Item from "./customSelect/Item";
import DxSelectBox from "devextreme-vue/select-box";
import DxTextArea from "devextreme-vue/text-area";
import DxTextBox from "devextreme-vue/text-box";
import { DxDropDownOptions } from "devextreme-vue/lookup";
var emitter = require("tiny-emitter/instance");
import yaziciServisi from "../../yaziciServisi";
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

import contextMenu from "../ui-elements/MixingMenu";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
import icSatinAlmaTalebiMessages from "@/views/Languages/IcSatinAlmaTalebi.js";

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxList,
    DxDataGrid,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
    DxGroupPanel,
    DxGrouping,
    DxDropDownOptions,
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
    DxScrolling,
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
    DatePicker,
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
    const today = new Date();
    today.setDate(today.getDate() + 3);
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      pageSizes: [20, 50, 100, 500],
      projeler: [],
      talepTurleri: [
        { KOD: "FirmOrder", AD: "FirmOrder" },
        { KOD: "Forecast", AD: "Forecast" },
      ],
      /* */
      STOK47E: {
        EVRAKNO: "" /* TALEP NO */,
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        ONAY_DURUM: "",
        CODEDBOLUM: "",
        CODEDKISI: "",
      },
      grupKodlar: {
        GK_1: "",
        GK_2: "",
        GK_3: "",
      },
      talepEdenBolum: null,
      talepCinsi: null,
      satinAlmaSorumlu: null,
      satinAlmaTalebi: null,

      STOK47T: [
        {
          EVRAKNO: "",
          ACIKKAPALI: "",
          ID: "",
          KOD: "",
          KOD_STOK00_AD: "",
          SF_MIKTAR: "",
          RTALEPEDILENTESTARIH: "",
          SATISSIPNO: "",
          SF_SF_UNIT: "",
          NOTE0: "",
          NONSTOK_AD: "",
        },
      ],
      /* grup popup için */
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,

      popupAdd: false,

      kriterler1: {},
      oncekievrakno: "",
      personeller: [],

      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      teslimatYerleri: [],
      languages: lang,
      secilenPersonel: null,
      secilenUrun: null,
      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      Image: "",
      popupImage: false,
      dateEditorOptions: {
        min: today,
      },
      columns: [],
      gridHeight: 400,
      kriterShowErrors: false,
      kriterInvalidFields: [],
    };
  },
  watch: {
    urunsearchInput(newVal) {
      if (newVal.length > 3) {
        this.urunsearch(newVal);
        //this.urunsearchInput = "";
      }
    },
  },
  methods: {
    updateGridHeight() {
      updateContentHeight(this, "gridWrapper", "gridHeight");
    },
    hasTextKriter(value) {
      return value != null && String(value).trim() !== "";
    },
    hasDepoKriter(value) {
      return value != null && value !== "";
    },
    hasMusteriKriter(value) {
      return value != null && this.hasTextKriter(value.KOD);
    },
    clearKriter(field) {
      if (field === "secilenPersonel") {
        this.secilenPersonel = null;
        return;
      }
      if (field === "CODEDBOLUM") {
        this.STOK47E.CODEDBOLUM = "";
        return;
      }
      if (field === "GK_1" || field === "GK_2" || field === "GK_3") {
        this.grupKodlar[field] = "";
        return;
      }
      const emptyValues = {
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
      };
      if (Object.prototype.hasOwnProperty.call(emptyValues, field)) {
        this.STOK47E[field] = emptyValues[field];
      }
    },
    isKriterEmpty(field) {
      if (field === "secilenPersonel") {
        return !this.hasMusteriKriter(this.secilenPersonel);
      }
      if (field === "CODEDBOLUM") {
        return !this.hasDepoKriter(this.STOK47E.CODEDBOLUM);
      }

      return false;
    },
    isKriterLabelError(field) {
      if (!this.kriterShowErrors || !this.kriterInvalidFields.includes(field)) {
        return false;
      }
      return this.isKriterEmpty(field);
    },
    getKaydetRequiredKriterler() {
      return ["CODEDBOLUM", "secilenPersonel"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      this.kriterInvalidFields = this.getKaydetRequiredKriterler().filter(
        (field) => this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    async onOptionChanged(e) {
      const keysToTrack = [
        "columns",
        "grouping",
        "sorting",
        "paging",
        "filterValue",
        "columnChooser",
        "columnFixing",
      ];

      if (keysToTrack.includes(e.name)) {
        // DevExtreme grid objesine erişip state al:
        const grid = e.component;
        const state = grid.state();
        await this.saveLayout(state);
      }
    },
    async saveLayout(state) {
      const json = JSON.stringify(state);
      const user = JSON.parse(localStorage.getItem("UserData"));

      // Kullanıcı bilgisi yoksa veya componentKey tanımsızsa kaydetme denemesi yapmayalım.
      if (!user || !user.id || !this.comp || !this.comp.key) {
        return;
      }

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      try {
        await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
      } catch (e) {
        // Layout kaydedilemese de uygulamanın çalışmasını engellemeyelim.
        // İsterseniz burada notify ile kullanıcıya bilgi verebilirsiniz.
        // this.$vs.notify({ title: "Uyarı", text: "Grid ayarları kaydedilemedi.", color: "warning" });
      }
    },
    async loadLayout() {
      const response = await this.$http.get(
        `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
      );
      const json = response.data.data.settingText;
      if (!json) return null;

      const parsedState = JSON.parse(json);
      return parsedState;
    },
    async getProjeler() {
      this.kriterler1 = {
        queryKey: "ProjeTanimlariGetirAktifler" /* Proje sorgu getir sorgusu */,
      };
      try {
        this.$vs.loading();
        const res = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.projeler = JSON.parse(res.data.data.dataJson);
      } finally {
        this.$vs.loading.close();
      }
    },
    //Tarih önceki günleri engelleme
    onEditorPreparing(e) {
      if (
        e.parentType === "dataRow" &&
        e.dataField === "RTALEPEDILENTESTARIH"
      ) {
        const today = new Date();
        const minDate = new Date(today);

        if (e.row.data.ORT_GUN == 0) {
          e.row.data.ORT_GUN = 3;
        }

        minDate.setDate(today.getDate() + e.row.data.ORT_GUN);

        e.editorOptions.min = minDate;
      }
    },

    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async onSelectionChanged(e) {
      var satirlar = e.selectedRowsData;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = this.selectedRows.filter((s) => s.ID == satirlar[i].ID);
        if (satir.length == 0) {
          this.selectedRows.push(satirlar[i]);
        }
      }
      this.rowCount = this.selectedRows.length;
    },
    async listeyeDon() {
      this.urunsearchInput = "";
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async okutulanlarGoster() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.selectedRows.forEach((or) => {
        this.urunler
          .store()
          .insert(or)
          .then(() => this.urunler.reload());
      });
    },
    async satirEkle() {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.urunsearchInput = "";
      this.selectedRows = [];

      this.popupAdd = true;
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    //
    async satirİptal(satir) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("icSatinAlmaTalebi.messages.deleteRowTitle"),
        text: this.$t("icSatinAlmaTalebi.messages.confirmDelete"),
        acceptText: this.$t("icSatinAlmaTalebi.buttons.delete"),
        cancelText: this.$t("icSatinAlmaTalebi.buttons.cancel"),
        accept: async () => {
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
          this.$nextTick(() => this.updateGridHeight());
        },
      });
    },

    popupAc(popupBaslik, popupTablo, popupEvrakNo, popupVeriler) {
      this.aktifPopupBaslik = popupBaslik;
      this.aktifPopupTablo = popupTablo;
      this.aktifPopupEvrakNo = popupEvrakNo;
      this.aktifPopupVeriler = JSON.parse(JSON.stringify(popupVeriler));
      this.aktifPopupAc = true;
    },

    veridegisimi(tablonunAdi, kosulu, verileri, basariDurumu) {
      //grup popupdan sana gelen cevap
      if (basariDurumu == true) {
        if (kosulu == "DEPT") {
          this.talepEdenBolum = verileri;
        } else if (kosulu == "S47GK1") {
          this.talepCinsi = verileri;
        } else if (kosulu == "S47GK2") {
          this.satinAlmaSorumlu = verileri;
        } else if (kosulu == "S47GK3") {
          this.satinAlmaTalebi = verileri;
        }
      }
    },
    /* grup1 kodları */
    async getGrupkod1(x) {
      if (this.talepEdenBolum == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "DEPT",
          queryKey: "DinamikGrupDataGetir",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.talepEdenBolum = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.STOK47E.CODEDBOLUM = this.talepEdenBolum.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    async getGrupkod2(x) {
      if (this.talepCinsi == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "S47GK1",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.talepCinsi = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKodlar.GK_1 = this.talepCinsi.filter((s) => s.KOD == x)[0].KOD;
      }
    },
    async getGrupkod3(x) {
      if (this.satinAlmaSorumlu == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "S47GK2",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.satinAlmaSorumlu = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKodlar.GK_2 = this.satinAlmaSorumlu.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },
    /* grup4 kodları */
    async getGrupkod4(x) {
      if (this.satinAlmaTalebi == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "S47GK3",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.satinAlmaTalebi = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKodlar.GK_3 = this.satinAlmaTalebi.filter(
          (s) => s.KOD == x
        )[0].KOD;
      }
    },

    personelonSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        search = search.toUpperCase();
        this.personelsearch(loading, search, this);
      }
    },
    personelsearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "Pers00kodAdSource" /* personel sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.personeller = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },

    urunsearch(search) {
      this.urunler = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$vs.loading();
      this.kriterler1 = {
        metin1: search,
        queryKey: "UrunkodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.$vs.loading.close();
          var satirlar = JSON.parse(res.data.data.dataJson);
          var list = [];
          for (var i = 0; i < satirlar.length; i++) {
            var satir = {
              ID: i,
              KDV: satirlar[i].KDV || 0,
              KOD: satirlar[i].KOD,
              PICTURE: satirlar[i].PICTURE,
              KOD2: satirlar[i].KOD2,
              AD: satirlar[i].AD,
              AD2: satirlar[i].AD2,
              SON_KUL: satirlar[i].SON_KUL,
              IUNIT: satirlar[i].IUNIT,
              GK_1_AD: satirlar[i].GK_1_AD,
              GK_2_AD: satirlar[i].GK_2_AD,
              GK_3_AD: satirlar[i].GK_3_AD,
              GK_4_AD: satirlar[i].GK_4_AD,
              GK_5_AD: satirlar[i].GK_5_AD,
              ORT_GUN: satirlar[i].ORT_GUN,
            };
            list.push(satir);
          }

          this.urunler = new DataSource({
            store: new ArrayStore({
              data: list,
            }),
          });
        });
    },

    /* bu alan değişecek makrodan tekrardan evrak oluşsun mu yoksa oluşmasın mı  */
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      if (!this.validateKaydetKriterler()) {
        if (this.isKriterEmpty("CODEDBOLUM")) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.selectDepartment"),
            "error",
            2222
          );
        } else if (this.isKriterEmpty("secilenPersonel")) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.selectPerson"),
            "error",
            2222
          );
        }
        return;
      }

      // Hücre düzenlemesi varsa önce store'a yaz
      const gridInstance =
        this.$refs.dataGrid &&
        (this.$refs.dataGrid.instance || this.$refs.dataGrid);
      if (gridInstance && typeof gridInstance.saveEditData === "function") {
        await gridInstance.saveEditData();
      }

      var satirdata =
        (this.dataSource.store() && this.dataSource.store()._array) ||
        this.dataSource.items() ||
        [];
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.SF_MIKTAR == 0 || satir.SF_MIKTAR < 0) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.quantityCannotBeZero"),
            "error",
            2000
          );
          return;
        }
        if (satir.ACIKKAPALI == "" || satir.ACIKKAPALI == null) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.openClosedRequired"),
            "error",
            2000
          );
          return;
        }
        if (
          satir.RTALEPEDILENTESTARIH == "" ||
          satir.RTALEPEDILENTESTARIH == null
        ) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.dateRequired"),
            "error",
            2000
          );
          return;
        }
        const kod = String(satir.KOD == null ? "" : satir.KOD)
          .trim()
          .toUpperCase();
        const nonStokAd = String(
          satir.NONSTOK_AD == null ? "" : satir.NONSTOK_AD
        ).trim();
        if (kod === "NSTOK" && !nonStokAd) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.nonStockNameRequired"),
            "error",
            3000
          );
          return;
        }
      }

      var satirdata = this.dataSource.store()._array;
      const req = [];
      satirdata.forEach((or) => {
        const reqItem = {
          //EVRAKNO: "",
          ACIKKAPALI: or.ACIKKAPALI,
          ID: or.ID,
          KOD: or.KOD,
          KOD_STOK00_AD: or.KOD_STOK00_AD,
          SF_MIKTAR: or.SF_MIKTAR,
          RTALEPEDILENTESTARIH: this.formatDate(or.RTALEPEDILENTESTARIH),
          SATISSIPNO: or.SATISSIPNO,
          SF_SF_UNIT: or.SF_SF_UNIT,
          NOTE0: or.NOTE0,
          NONSTOK_AD: or.NONSTOK_AD,
          CHPROJENO: or.PROJENO,
          ORDERTYPE: or.ORDERTYPE != null ? or.ORDERTYPE : null,
        };
        req.push(reqItem);
      });

      var jsonmodel = {
        EVRAKNO: this.STOK47E.EVRAKNO,
        CODEDKISI: this.secilenPersonel.KOD,
        SIPLEILGILINOTLAR_1: this.STOK47E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2: this.STOK47E.SIPLEILGILINOTLAR_2,
        CODEDBOLUM: this.STOK47E.CODEDBOLUM,
        // CODEDKISI: this.STOK47E.CODEDKISI,
        GK_1: this.grupKodlar.GK_1,
        GK_2: this.grupKodlar.GK_2,
        GK_3: this.grupKodlar.GK_3,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      this.$vs.loading();
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SatinalmaTalebiOlustur" /* stok47 için makro olacak */,
      };
      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then((response) => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: this.$t("icSatinAlmaTalebi.messages.macroError"),
                  text: response.data.message,
                  acceptText: this.$t("icSatinAlmaTalebi.buttons.close"),
                  accept: null,
                });
                return;
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: this.$t("icSatinAlmaTalebi.messages.success"),
                  text: this.$t("icSatinAlmaTalebi.messages.operationSuccess"),
                });
                var cevap = JSON.parse(response.data.data);
                notify(
                  this.$t("icSatinAlmaTalebi.messages.saveSuccess"),
                  "success",
                  2000
                );
                console.log(response.data.data);
                this.EvrakYukle(cevap.data, "");
              }
            } else {
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: this.$t("icSatinAlmaTalebi.messages.apiError"),
                text: response.data.message,
                position: "top-center",
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: this.$t("icSatinAlmaTalebi.messages.webError"),
          text: this.$t("icSatinAlmaTalebi.messages.webErrorDetail"),
          acceptText: this.$t("icSatinAlmaTalebi.buttons.close"),
          accept: null,
        });
      }
    },
    async EvrakSil(deger) {
      if (this.STOK47E != null) {
        if (this.STOK47E.EVRAKNO == "" || this.STOK47E.EVRAKNO == null) {
          notify(
            this.$t("icSatinAlmaTalebi.messages.selectDocument"),
            "error",
            2000
          );
          return;
        }
      }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: this.$t("icSatinAlmaTalebi.messages.deleteDocumentTitle"),
        text: this.$t("icSatinAlmaTalebi.messages.confirmDelete"),
        acceptText: this.$t("icSatinAlmaTalebi.buttons.delete"),
        cancelText: this.$t("icSatinAlmaTalebi.buttons.cancel"),
        accept: async () => {
          var JsonParams = {
            ModulName: "STOK47",
            DocNo: this.STOK47E.EVRAKNO,
          };
          var jsonconvert = JSON.stringify(JsonParams);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "EvrakSil",
          };
          this.$vs.loading();
          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then((response0) => {
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: this.$t("icSatinAlmaTalebi.messages.success"),
                  text: this.$t(
                    "icSatinAlmaTalebi.messages.operationSuccessDot"
                  ),
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
                this.EkranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: this.$t("icSatinAlmaTalebi.messages.error"),
                  text:
                    this.$t("icSatinAlmaTalebi.messages.operationFailedRetry") +
                    response.message,
                  color: "danger",
                  position: "top-center",
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: this.$t("icSatinAlmaTalebi.messages.error"),
                text:
                  this.$t(
                    "icSatinAlmaTalebi.messages.operationFailedRetryShort"
                  ) + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },

    async EkranTemizle() {
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];
      this.STOK47E.EVRAKNO = "";
      this.secilenPersonel = null;
      this.STOK47E.CODEDBOLUM = "";
      this.STOK47E.CODEDKISI = "";
      this.STOK47E.SIPLEILGILINOTLAR_1 = "";
      this.STOK47E.SIPLEILGILINOTLAR_2 = "";
      this.STOK47E.ONAY_DURUM = "";
      this.grupKodlar.GK_1 = "";
      this.grupKodlar.GK_2 = "";
      this.grupKodlar.GK_3 = "";
      emitter.emit("EvrakDocumentNo", this.STOK47E.EVRAKNO);
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK47E.EVRAKNO;
      if (this.STOK47E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK47E.EVRAKNO;
      if (this.STOK47E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.$vs.loading();
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK47E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK47E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK47E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK47E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK47E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK47E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK47E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK47E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK47E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK47E.EVRAKNO == "") {
        this.STOK47E.EVRAKNO = evrakno;
      }

      if (this.STOK47E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK47E.EVRAKNO,
          queryKey:
            "Stok47eBilgileriGetir" /* STOK47E İÇİN GELECEK OLAN ALAN */,
        };
        var response = await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var degerE = JSON.parse(response.data.data.dataJson);

              this.STOK47E.CODEDBOLUM = degerE[0].CODEDBOLUM;
              this.secilenPersonel = {
                AD: degerE[0].CODEDKISIAD,
                KOD: degerE[0].CODEDKISI,
              };

              this.grupKodlar.GK_1 = degerE[0].GK_1;
              this.grupKodlar.GK_2 = degerE[0].GK_2;
              this.grupKodlar.GK_3 = degerE[0].GK_3;
              this.STOK47E.SIPLEILGILINOTLAR_1 = degerE[0].SIPLEILGILINOTLAR_1;
              this.STOK47E.SIPLEILGILINOTLAR_2 = degerE[0].SIPLEILGILINOTLAR_2;
              this.STOK47E.ONAY_DURUM = degerE[0].ONAY_DURUM || "";
              this.kriterler1 = {
                metin1: this.STOK47E.EVRAKNO,
                queryKey: "Stok47tSatirBilgileriGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);
                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert({
                        ...or,
                        ORDERTYPE: or.ORDERTYPE != null ? or.ORDERTYPE : null,
                      })
                      .then(() => this.dataSource.reload());
                  });
                  this.$nextTick(() => this.updateGridHeight());
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: this.$t("icSatinAlmaTalebi.messages.error"),
                    text: er.response.data.Message,
                    color: "red",
                    position: "top-center",
                  });
                });
            }
          })
          .catch((error) => {
            this.$vs.loading.close();
            this.$vs.notify({
              title: this.$t("icSatinAlmaTalebi.messages.error"),
              text: error.response.data.Message,
              color: "red",
              position: "top-center",
            });
          });
      }

      this.$vs.loading.close();
      yaziciServisi.evrakSec(this.STOK47E.EVRAKNO, this.comp.key, this.$http);
      emitter.emit("EvrakDocumentNo", this.STOK47E.EVRAKNO);
      this.$nextTick(() => this.updateGridHeight());
    },
    disabledStartDate(date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return (
        date < today || date < new Date(today.getTime() + 15 * 24 * 3600 * 1000)
      );
    },
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      //   console.log(this.selectedRows);
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];
        // console.log(or);
        if (or.ORT_GUN == 0) {
          or.ORT_GUN = 3;
        }

        const newDate = this.addDays(new Date(), or.ORT_GUN);
        this.today = newDate;
        this.dataSource.store().insert({
          EVRAKNO: "",
          ACIKKAPALI: "A",
          KOD: or.KOD,
          KOD_STOK00_AD: or.AD,
          SF_MIKTAR: 0,
          RTALEPEDILENTESTARIH: this.formatDate(newDate),
          SATISSIPNO: "",
          SF_SF_UNIT: or.IUNIT,
          NOTE0: "",
          NONSTOK_AD: "",
          ORDERTYPE: null,
          ORT_GUN: or.ORT_GUN,
        });
      }
      // console.log(this.dataSource.store()._array);
      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
      this.$nextTick(() => this.updateGridHeight());
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    addDays(date, days) {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    },
  },
  created() {
    if (this.$i18n && icSatinAlmaTalebiMessages) {
      Object.keys(icSatinAlmaTalebiMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(
          locale,
          icSatinAlmaTalebiMessages[locale]
        );
      });
    }
    this.getGrupkod1(null);
    this.getGrupkod2(null);
    this.getGrupkod3(null);
    this.getGrupkod4(null);
    this.getProjeler();
    var self = this;
    emitter.on("EvragiYukleSTOK47", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
    emitter.emit("EvrakDocumentNo", this.STOK47E.EVRAKNO);
  },
  mounted() {
    setupContentAreaHeight(this, "gridWrapper", "gridHeight");
    this.$nextTick(() => this.updateGridHeight());
  },
  beforeDestroy() {
    teardownContentAreaHeight(this);
  },
};
</script>
<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
<style type="text/css">
.ColumnsAutomatic {
  background-color: aliceblue;
}
.ColumnsAutomatic2 {
  color: #303030;
}
</style>
<style>
#ic-satin-alma-talebi-page .kriter-input-wrap {
  position: relative;
}

#ic-satin-alma-talebi-page {
  --kriter-field-height: 36px;
}

#ic-satin-alma-talebi-page .ic-satin-alma-talebi-form-panel {
  padding-top: 0;
}

#ic-satin-alma-talebi-page .ic-satin-alma-talebi-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-top: 2px;
}

#ic-satin-alma-talebi-page .ic-satin-alma-talebi-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#ic-satin-alma-talebi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#ic-satin-alma-talebi-page .kriter-label-error {
  color: #ea5455 !important;
}

#ic-satin-alma-talebi-page .kriter-input-wrap .vs-con-input,
#ic-satin-alma-talebi-page .kriter-input-wrap .vs-con-input-label,
#ic-satin-alma-talebi-page .vs-con-input.kriter-input,
#ic-satin-alma-talebi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#ic-satin-alma-talebi-page .kriter-input-wrap .kriter-input .vs-input--input,
#ic-satin-alma-talebi-page .vs-input.kriter-input .vs-input--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 22px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#ic-satin-alma-talebi-page .vs-input.kriter-input[disabled] .vs-input--input {
  padding-right: 9px !important;
}

#ic-satin-alma-talebi-page
  .vs-input.kriter-input--onay-durum
  .vs-input--input {
  color: #e53935 !important;
  font-weight: 600;
  -webkit-text-fill-color: #e53935 !important;
  opacity: 1 !important;
}

#ic-satin-alma-talebi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#ic-satin-alma-talebi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#ic-satin-alma-talebi-page .kriter-select-wrap .vs-select--input,
#ic-satin-alma-talebi-page .kriter-select-wrap input.vs-select--input {
  height: var(--kriter-field-height) !important;
  min-height: var(--kriter-field-height) !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  padding-left: 9px !important;
  padding-right: 52px !important;
  line-height: var(--kriter-field-height) !important;
  font-size: 14px !important;
  border-radius: 4px;
  box-sizing: border-box;
}

#ic-satin-alma-talebi-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .vs-select--input,
#ic-satin-alma-talebi-page
  .kriter-select-wrap--prepend
  .vx-input-group
  input.vs-select--input {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

#ic-satin-alma-talebi-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .input-group-prepend {
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
}

#ic-satin-alma-talebi-page
  .kriter-select-wrap--prepend
  .vx-input-group
  .prepend-text {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 8px;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#ic-satin-alma-talebi-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#ic-satin-alma-talebi-page .kriter-input-wrap .kriter-clear-btn {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: none;
  background: transparent;
  color: #b0b0b0;
  font-size: 12px;
  line-height: 1;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#ic-satin-alma-talebi-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn {
  right: 28px;
}

#ic-satin-alma-talebi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}
</style>
