<template>
  <div id="satinalma-siparisi-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12 pl-4">
        <div class="vx-row satinalma-siparisi-kriter-row">
          <div class="vx-col w-full lg:w-2/12 pr-2">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="IlkEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="orange"
                  icon="icon-chevrons-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="SonEvrakaGit"
                ></vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full lg:w-6/12 pr-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-left"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirOncekiEvrakaGit"
                ></vs-button>
              </div>
              <div class="vx-col w-full lg:w-6/12 pl-2">
                <vs-button
                  color="#ff7c00"
                  icon="icon-chevron-right"
                  icon-pack="feather"
                  class="w-full"
                  @click="BirSonrakiEvrakaGit"
                >
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="yeniSiparis"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              <small>{{ $t("satinalmaSiparisi.buttons.newOrder") }}</small>
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
            <div class="vx-row">
              <div class="vx-col w-full">
                <vs-button
                  color="#004F9F"
                  class="w-full"
                  style="height: 38px; padding: 0"
                  @click="talepler()"
                >
                  <small>{{ $t("satinalmaSiparisi.buttons.requests") }}</small>
                </vs-button>
              </div>
            </div>
            <div class="vx-row mt-2">
              <div class="vx-col w-full">
                <vs-button
                  color="#F3686D"
                  class="w-full"
                  style="height: 38px; padding: 0"
                  @click="teklifler()"
                >
                  <small>{{ $t("satinalmaSiparisi.buttons.offers") }}</small>
                </vs-button>
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
            <vs-button
              color="orange"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="satirEkle('')"
            >
              <feather-icon icon="PlusCircleIcon"></feather-icon>
              <br />
              {{ $t("satinalmaSiparisi.buttons.addRow") }}
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
            <vs-button
              color="success"
              class="w-full"
              size="small"
              style="height: 83px; padding: 0"
              @click="kaydet()"
            >
              <feather-icon icon="SaveIcon"></feather-icon>
              <br />
              <small>{{ $t("satinalmaSiparisi.buttons.save") }}</small>
            </vs-button>
          </div>
          <div class="vx-col w-full lg:w-2/12 pr-2 pl-1">
            <vs-button
              :disabled="STOK46E.EVRAKNO == ''"
              color="danger"
              class="w-full"
              size="small"
              style="height: 83px !important; padding: 0"
              @click="
                () => {
                  silPopup = true;
                }
              "
            >
              <feather-icon icon="Trash2Icon"></feather-icon>
              <br />{{ $t("satinalmaSiparisi.buttons.delete") }}
            </vs-button>
          </div>
        </div>
      </div>
      <div class="vx-col w-full sm:w-9/12 satinalma-siparisi-form-panel">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <div class="vx-row satinalma-siparisi-belge-row">
              <div class="vx-col w-full lg:w-7/12">
                <small class="kriter-label">{{
                  $t("satinalmaSiparisi.labels.orderNo")
                }}</small>
                <vs-input
                  disabled
                  class="w-full kriter-input"
                  v-model="STOK46E.EVRAKNO"
                />
              </div>
              <div class="vx-col w-full lg:w-5/12">
                <small class="kriter-label">{{
                  $t("satinalmaSiparisi.labels.date")
                }}</small>
                <vs-input
                  disabled
                  class="w-full kriter-input"
                  v-model="STOK46E.TARIHG"
                />
              </div>
            </div>
          </div>
          <div class="vx-col w-full lg:w-5/12">
            <small
              class="kriter-label"
              :class="{
                'kriter-label-error': isKriterLabelError('secilenMusteri'),
              }"
              >{{ $t("satinalmaSiparisi.labels.selectSupplier") }}</small
            >
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                @input="musteriCikis()"
                :filterable="false"
                :options="musteriler"
                v-model="secilenMusteri"
                :getOptionLabel="(musteriler) => musteriler.AD"
                @search="musterionSearch"
              >
                <template slot="no-options">{{
                  $t("satinalmaSiparisi.placeholders.searchCustomer")
                }}</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option["KOD"] + " - " + option["AD"] }}
                  </div>
                </template>
              </v-select>
            </div>
          </div>

          <div class="vx-col w-full lg:w-2/12">
            <small
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('KUR') }"
              >{{ $t("satinalmaSiparisi.labels.exchangeRate") }}</small
            >
            <div class="kriter-input-wrap">
              <vs-input
                class="w-full kriter-input"
                @input="kurCikis()"
                type="number"
                v-model="STOK46E.KUR"
              />
              <button
                v-if="hasKurKriter(STOK46E.KUR)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('satinalmaSiparisi.labels.clear')"
                @click="clearKriter('KUR')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <small
              class="kriter-label"
              :class="{ 'kriter-label-error': isKriterLabelError('PRICEUNIT') }"
              >{{ $t("satinalmaSiparisi.labels.currency") }}</small
            >
            <div class="kriter-input-wrap kriter-select-wrap">
              <vs-select
                autocomplete
                class="w-full kriter-select"
                v-model="STOK46E.PRICEUNIT"
                @input="parabirimDegis()"
              >
                <vs-select-item
                  :key="index"
                  :value="item.KOD"
                  :text="item.KOD"
                  v-for="(item, index) in parabirimleri"
                />
              </vs-select>
              <button
                v-if="hasDepoKriter(STOK46E.PRICEUNIT)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('satinalmaSiparisi.labels.clear')"
                @click="clearKriter('PRICEUNIT')"
              >
                ×
              </button>
            </div>
          </div>
        </div>
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <small class="kriter-label">{{
              $t("satinalmaSiparisi.labels.shippingTerms")
            }}</small>
            <div class="kriter-input-wrap">
              <vs-input
                class="w-full kriter-input"
                v-model="STOK46E.NAKLIYEKOSULLARI"
              />
              <button
                v-if="hasTextKriter(STOK46E.NAKLIYEKOSULLARI)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('satinalmaSiparisi.labels.clear')"
                @click="clearKriter('NAKLIYEKOSULLARI')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <small class="kriter-label">{{
              $t("satinalmaSiparisi.labels.paymentDays")
            }}</small>
            <div class="kriter-input-wrap">
              <vs-input class="w-full kriter-input" v-model="STOK46E.VADE" />
              <button
                v-if="hasTextKriter(STOK46E.VADE)"
                type="button"
                class="kriter-clear-btn"
                :title="$t('satinalmaSiparisi.labels.clear')"
                @click="clearKriter('VADE')"
              >
                ×
              </button>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <small class="kriter-label">{{
              $t("satinalmaSiparisi.labels.paymentType")
            }}</small>
            <div class="kriter-input-wrap kriter-v-select-wrap">
              <v-select
                class="w-full kriter-v-select"
                :filterable="false"
                :options="odemeTurleri"
                v-model="secilenOdemeTuru"
                :getOptionLabel="(item) => item.AD"
                @input="odemeTuruDegis"
              >
                <template slot="no-options">{{
                  $t("satinalmaSiparisi.placeholders.selectPaymentType")
                }}</template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">{{ option["AD"] }}</div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">{{ option["AD"] }}</div>
                </template>
              </v-select>
            </div>
          </div>
          <div class="vx-col w-full lg:w-2/12"></div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-button
              color="primary"
              class="w-full mt-4"
              size="small"
              @click="fiyatlandir()"
            >
              <small>{{ $t("satinalmaSiparisi.buttons.price") }}</small>
            </vs-button>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-0 satinalma-siparisi-kriter-row">
      <div class="vx-col sm:w-4/12 w-full">
        <div class="w-full">
          <small class="kriter-label">{{
            $t("satinalmaSiparisi.labels.note1")
          }}</small>
          <div class="kriter-input-wrap">
            <vs-input
              v-model="STOK46E.SIPLEILGILINOTLAR_1"
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasTextKriter(STOK46E.SIPLEILGILINOTLAR_1)"
              type="button"
              class="kriter-clear-btn"
              :title="$t('satinalmaSiparisi.labels.clear')"
              @click="clearKriter('SIPLEILGILINOTLAR_1')"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      <div class="vx-col sm:w-2/12 w-full">
        <div class="w-full">
          <small class="kriter-label">{{
            $t("satinalmaSiparisi.labels.orderTaker")
          }}</small>
          <div class="kriter-input-wrap">
            <vs-input
              v-model="STOK46E.SIPIALAN"
              class="w-full kriter-input"
              autocomplete="nope"
            />
            <button
              v-if="hasTextKriter(STOK46E.SIPIALAN)"
              type="button"
              class="kriter-clear-btn"
              :title="$t('satinalmaSiparisi.labels.clear')"
              @click="clearKriter('SIPIALAN')"
            >
              ×
            </button>
          </div>
        </div>
      </div>
      <div class="vx-col sm:w-2/12 w-full">
        <small
          class="kriter-label"
          :class="{ 'kriter-label-error': isKriterLabelError('SIPIVEREN') }"
          >{{ $t("satinalmaSiparisi.labels.orderPlacer") }}</small
        >
        <div class="kriter-input-wrap kriter-select-wrap">
          <vs-select
            autocomplete
            class="w-full kriter-select"
            v-model="STOK46E.SIPIVEREN"
          >
            <vs-select-item
              :key="index"
              :value="item.KOD"
              :text="item.AD"
              v-for="(item, index) in sipiverenler"
            />
          </vs-select>
          <button
            v-if="hasDepoKriter(STOK46E.SIPIVEREN)"
            type="button"
            class="kriter-clear-btn"
            :title="$t('satinalmaSiparisi.labels.clear')"
            @click="clearKriter('SIPIVEREN')"
          >
            ×
          </button>
        </div>
      </div>
      <div class="vx-col sm:w-4/12 w-full">
        <div class="w-full">
          <small class="kriter-label">{{
            $t("satinalmaSiparisi.labels.approvalStatus")
          }}</small>
          <div class="kriter-input-wrap kriter-input-wrap--readonly">
            <vs-input
              disabled
              class="w-full kriter-input kriter-input--onay-durum"
              v-model="STOK46E.ONAY_DURUM"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="vx-row mt-2 mb-0">
      <div class="vx-col w-full">
        <div ref="gridWrapper">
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
            :height="gridHeight"
            @row-updated="editRecord"
            @context-menu-preparing="onContextMenuPreparing"
            @option-changed="onOptionChanged"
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
              :caption="$t('satinalmaSiparisi.columns.id')"
              :visible="false"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxColumn
              name="openClosed"
              :caption="$t('satinalmaSiparisi.columns.openClosed')"
              :fixed="true"
              cell-template="settingTemplate"
              :width="80"
              id="statu"
              cssClass="ColumnsColor"
            />
            <template #settingTemplate="{ data }">
              <div class="vx-row w-full" style="padding: 0px; margin: 0px">
                <div class="w-full" style="padding: 0px; margin: 0px">
                  <vs-select
                    style="padding: 0px; margin: 0px"
                    autocomplete
                    class="w-full"
                    v-model="data.data.ACIKKAPALI"
                    @change="satirstatuSec(data.data)"
                  >
                    <vs-select-item :value="'A'" text="A" />
                    <vs-select-item :value="'K'" text="K" />
                  </vs-select>
                </div>
              </div>
            </template>

            <DxColumn
              :width="120"
              data-field="KOD"
              :caption="$t('satinalmaSiparisi.columns.stockCode')"
              :allow-editing="false"
              :visible="true"
            ></DxColumn>

            <DxColumn
              data-field="AD"
              :caption="$t('satinalmaSiparisi.columns.stockName')"
              :allow-editing="false"
              :min-width="opsanOzelTemplateGozuksun ? 350 : 50"
            />
            <DxColumn
              cssClass="ColumnsColor"
              data-field="NOTE0"
              :caption="$t('satinalmaSiparisi.columns.description')"
              :allow-editing="true"
            />
            <DxColumn
              cssClass="ColumnsColor"
              :width="200"
              data-field="NONSTOK_AD"
              :caption="$t('satinalmaSiparisi.columns.nonStockProductName')"
              :allow-editing="true"
            />
            <DxColumn
              cssClass="ColumnsColor"
              :width="120"
              data-field="SF_MIKTAR"
              :caption="$t('satinalmaSiparisi.columns.quantity')"
              alignment="right"
              format="#,##0.###"
              data-type="number"
            ></DxColumn>

            <DxColumn
              :width="60"
              data-field="SF_SF_UNIT"
              :caption="$t('satinalmaSiparisi.columns.unit')"
              :allow-editing="false"
            />
            <DxColumn
              cssClass="ColumnsColor"
              :width="90"
              data-field="OR_FIYAT"
              format="#,##0.####"
              alignment="right"
              data-type="number"
              :caption="$t('satinalmaSiparisi.columns.unitPrice')"
            />
            <DxColumn
              :width="80"
              data-field="OR_TUTAR"
              format="#,##0.##"
              alignment="right"
              data-type="number"
              :caption="$t('satinalmaSiparisi.columns.originalAmount')"
              :allow-editing="false"
            />
            <DxColumn
              name="KDV_ORANI"
              cssClass="ColumnsColor"
              :width="70"
              data-field="KDV_ORANI"
              alignment="right"
              data-type="number"
              :caption="$t('satinalmaSiparisi.columns.vatRate')"
              :visible="!opsanOzelTemplateGozuksun"
            />
            <DxColumn
              name="OR_KDVTUT_EFEKTIF"
              :width="70"
              data-field="OR_KDVTUT_EFEKTIF"
              alignment="right"
              data-type="number"
              format="#,##0.####"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.vatAmount')"
              :visible="!opsanOzelTemplateGozuksun"
            />
            <DxColumn
              name="OR_KDVDAHILTUTAR"
              :width="85"
              data-field="OR_KDVDAHILTUTAR"
              alignment="right"
              data-type="number"
              format="#,##0.####"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.vatInclusiveAmount')"
              :visible="!opsanOzelTemplateGozuksun"
            />

            <DxColumn
              :width="90"
              data-field="TL_TUTAR"
              format="#,##0.##"
              alignment="right"
              data-type="number"
              :caption="$t('satinalmaSiparisi.columns.tlAmount')"
              :allow-editing="false"
              :visible="!opsanOzelTemplateGozuksun"
            />

            <DxColumn
              :width="80"
              data-field="KUR"
              format="#,##0.####"
              alignment="right"
              data-type="number"
              :caption="$t('satinalmaSiparisi.columns.exchangeRate')"
              :allow-editing="false"
              :visible="!opsanOzelTemplateGozuksun"
            />

            <DxColumn
              :width="90"
              data-field="PRICEUNIT"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.currency')"
            ></DxColumn>

            <DxColumn
              cssClass="ColumnsColor"
              :width="110"
              data-field="RTESTARIH"
              data-type="date"
              :caption="$t('satinalmaSiparisi.columns.deliveryDate')"
            />
            <DxColumn
              :width="120"
              data-field="KAPANAN"
              :caption="$t('satinalmaSiparisi.columns.deliveryNoteEntry')"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
            ></DxColumn>
            <DxColumn
              :width="120"
              data-field="SF_IADEALINANMIKTAR"
              :caption="$t('satinalmaSiparisi.columns.returnQuantity')"
              alignment="right"
              format="#,##0.###"
              data-type="number"
              :allow-editing="false"
              :visible="!opsanOzelTemplateGozuksun"
            ></DxColumn>
            <DxColumn
              :width="140"
              cssClass="ColumnsColor"
              data-field="ORDERTYPE"
              :caption="$t('satinalmaSiparisi.columns.orderType')"
              :allow-editing="true"
            >
              <DxLookup
                :data-source="talepTurleri"
                value-expr="KOD"
                display-expr="KOD"
              />
            </DxColumn>
            <DxColumn
              data-field="CHPROJENO"
              :caption="$t('satinalmaSiparisi.columns.project')"
              :width="200"
              cssClass="ColumnsAutomatic"
              :visible="!opsanOzelTemplateGozuksun"
            >
              <DxLookup
                :data-source="projeler"
                value-expr="EVRAKNO"
                display-expr="ACIKLAMA"
              />
            </DxColumn>
            <DxColumn
              name="actions"
              :width="80"
              :fixed="true"
              :caption="$t('satinalmaSiparisi.columns.actions')"
              fixedPosition="right"
              cellTemplate="KartTemplate"
            >
            </DxColumn>
            <template #KartTemplate="{ data }">
              <div class="flex flex-wrap" v-if="data.data.KAPANAN === 0">
                <vs-button
                  color="danger"
                  @click="removeTip(data)"
                  style="
                    padding: 0.2rem 2rem !important;
                    padding-left: 0px !important;
                    width: 40px;
                  "
                >
                  <vs-avatar
                    style="height: 100%"
                    icon-pack="feather"
                    icon="icon-trash"
                  />
                </vs-button>
              </div>
            </template>
            <DxSummary>
              <DxTotalItem
                column="SF_MIKTAR"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="OR_TUTAR"
                value-format="#,##0.##"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="TL_TUTAR"
                value-format="#,##0.##"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
                :visible="!opsanOzelTemplateGozuksun"
              />
              <DxTotalItem
                column="OR_KDVDAHILTUTAR"
                value-format="#,##0.##"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
                :visible="!opsanOzelTemplateGozuksun"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </div>

    <vs-popup
      style="z-index: 10 !important"
      class="holamundo"
      :title="$t('satinalmaSiparisi.popups.stockCardSelection')"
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
            >{{ $t("satinalmaSiparisi.buttons.add") }}</vs-button
          >
        </div>
      </div>
      <div class="vx-row mt-3">
        <div class="vx-col w-full">
          <vs-input
            class="w-full"
            :label="$t('satinalmaSiparisi.labels.searchProduct')"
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
            :column-min-width="80"
            :row-alternation-enabled="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            column-resizing-mode="widget"
            @selection-changed="SelectProduct"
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
              :caption="$t('satinalmaSiparisi.columns.id')"
              :visible="false"
            />

            <DxColumnFixing :enabled="true" />
            <DxColumn
              :width="80"
              data-field="PICTURE"
              :caption="$t('satinalmaSiparisi.columns.image')"
              :allow-editing="false"
              cellTemplate="pictureTemplate"
              :visible="true"
            ></DxColumn>
            <template #pictureTemplate="{ data }">
              <div class="row">
                <div class="vx-col w-full">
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
              :caption="$t('satinalmaSiparisi.columns.code')"
              alignment="right"
            ></DxColumn>

            <DxColumn
              data-field="AD"
              :caption="$t('satinalmaSiparisi.columns.name')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD2"
              :caption="$t('satinalmaSiparisi.columns.name2')"
              :allow-editing="false"
            />
            <DxColumn
              :width="90"
              data-field="IUNIT"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.unit')"
            ></DxColumn>

            <DxColumn
              :width="90"
              data-field="GK_4_AD"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.gk4')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_1_AD"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.gk1')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_2_AD"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.gk2')"
            ></DxColumn>
            <DxColumn
              :width="90"
              data-field="GK_3_AD"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.gk3')"
            ></DxColumn>
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 10 !important"
      class="fullscreen"
      :title="$t('satinalmaSiparisi.popups.requests')"
      :active.sync="talepPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="secilenleriEkle()"
            >{{
              $t("satinalmaSiparisi.buttons.addSelectedRequests")
            }}</vs-button
          >
        </div>
      </div>
      <div class="wx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="talepSource"
            height="50vh"
            :word-wrap-enabled="false"
            :show-borders="true"
            :show-row-lines="true"
            :row-alternation-enabled="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="60"
            @selection-changed="onSelectionChanged"
          >
            <DxPager
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />

            <DxPaging :page-size="50" />
            <DxColumnFixing :enabled="true" />
            <DxColumnChooser :enabled="true" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

            <DxColumn
              data-field="EVRAKNO"
              :caption="$t('satinalmaSiparisi.columns.documentNo')"
              :allow-editing="false"
              :group-index="0"
              sort-order="desc"
              :show-when-grouped="false"
              :allow-grouping="true"
            />
            <DxColumn
              data-field="PROJEACIKLAMA"
              :caption="$t('satinalmaSiparisi.columns.project')"
              :allow-editing="false"
            />

            <DxColumn
              :width="120"
              data-field="TARIH"
              :caption="$t('satinalmaSiparisi.columns.date')"
              data-type="date"
              format="dd/MM/yyyy"
              :visible="true"
            />
            <DxColumn
              data-field="GK_1_AD"
              :caption="$t('satinalmaSiparisi.columns.groupCode1')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="BOLUM"
              :caption="$t('satinalmaSiparisi.columns.department')"
              :allow-editing="false"
            />

            <DxColumn
              data-field="TALEP_EDEN"
              :caption="$t('satinalmaSiparisi.columns.requester')"
              :width="120"
              :allow-editing="false"
            />

            <DxColumn
              data-field="KOD"
              :caption="$t('satinalmaSiparisi.columns.code')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="AD"
              :caption="$t('satinalmaSiparisi.columns.name')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="NONSTOK_AD"
              :caption="$t('satinalmaSiparisi.columns.nonStockProductName')"
              :allow-editing="false"
            />
            <DxColumn
              :width="90"
              data-field="MIKTAR"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.quantity')"
            />
            <DxColumn
              :width="90"
              data-field="KAPANAN"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.closed')"
            />
            <DxColumn
              :width="90"
              data-field="BAKIYE"
              format="#,##0.###"
              alignment="right"
              data-type="number"
              :allow-editing="false"
              :caption="$t('satinalmaSiparisi.columns.balance')"
            />

            <DxColumn
              data-field="BIRIM"
              :caption="$t('satinalmaSiparisi.columns.unit')"
              :width="120"
              :allow-editing="false"
            />
            <DxColumn
              :width="120"
              data-field="RTALEPEDILENTESTARIH"
              :caption="$t('satinalmaSiparisi.columns.deliveryDate')"
              data-type="date"
              format="dd/MM/yyyy"
              :visible="true"
            />
            <DxColumn
              :width="100"
              data-field="ORDERTYPE"
              :caption="$t('satinalmaSiparisi.columns.orderType')"
              :allow-editing="false"
            />
            <DxColumn
              :width="250"
              data-field="DEFAULT_SUPPLIER"
              :caption="$t('satinalmaSiparisi.columns.defaultSupplier')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ACIKLAMA"
              :caption="$t('satinalmaSiparisi.columns.description')"
              :allow-editing="false"
            />
            <DxColumn
              data-field="ARTNO"
              :caption="$t('satinalmaSiparisi.columns.artNo')"
              :allow-editing="false"
              :visible="false"
            />
          </DxDataGrid>
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      :title="$t('satinalmaSiparisi.popups.warning')"
      height="auto"
      :active.sync="silPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>{{ $t("satinalmaSiparisi.messages.confirmDeleteDocument") }}</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="EvrakSil()"
            >{{ $t("satinalmaSiparisi.buttons.yes") }}</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >{{ $t("satinalmaSiparisi.buttons.no") }}</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      style="z-index: 100 !important"
      class="holamundo"
      :title="$t('satinalmaSiparisi.popups.productImage')"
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
    <vs-popup
      style="z-index: 10 !important"
      class="fullscreen"
      :title="$t('satinalmaSiparisi.popups.offers')"
      :active.sync="teklifPopup"
    >
      <div class="vx-row">
        <div class="vx-col w-full lg:w-10/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            color="success"
            icon="icon-print"
            icon-pack="feather"
            class="w-full"
            style="height: 100%; float: right !important"
            @click="secilenTeklifleriEkle()"
            >{{ $t("satinalmaSiparisi.buttons.addSelectedOffers") }}
          </vs-button>
        </div>
      </div>
      <div class="wx-row mt-3">
        <div class="vx-col w-full">
          <DxDataGrid
            :data-source="teklifSource"
            width="100%"
            :word-wrap-enabled="false"
            :remote-operations="false"
            :column-min-width="60"
            :show-borders="true"
            :show-row-lines="true"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :column-auto-width="true"
            @selection-changed="teklifonSelectionChanged"
            height="65vh"
          >
            <DxPaging :page-size="50" />
            <DxPager
              :visible="true"
              :allowed-page-sizes="pageSizes"
              :show-page-size-selector="true"
            />
            <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />
            <DxGroupPanel :visible="true" />
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxColumn
              data-field="EVRAKNO"
              :caption="$t('satinalmaSiparisi.columns.documentNo')"
              :allow-editing="false"
              :group-index="0"
              sort-order="desc"
              :show-when-grouped="false"
              :allow-grouping="true"
            />

            <DxColumn
              :width="120"
              data-field="CHPROJEAD"
              :caption="$t('satinalmaSiparisi.columns.project')"
            />
            <DxColumn
              :width="120"
              data-field="KOD"
              :caption="$t('satinalmaSiparisi.columns.stockCode')"
              :allow-editing="false"
            />

            <DxColumn
              data-field="AD"
              :caption="$t('satinalmaSiparisi.columns.stockName')"
              :allow-editing="false"
            />

            <DxColumn
              :width="100"
              data-field="CH_KODU"
              :caption="$t('satinalmaSiparisi.columns.supplierCode')"
            />

            <DxColumn
              :width="250"
              data-field="CH_AD"
              :caption="$t('satinalmaSiparisi.columns.supplierName')"
            />
            <DxColumn
              :width="100"
              data-field="SF_MIKTAR"
              :caption="$t('satinalmaSiparisi.columns.quantity')"
              alignment="right"
              format="#,##0.###"
              data-type="number"
            />
            <DxColumn
              :width="100"
              data-field="OR_FIYAT"
              :caption="$t('satinalmaSiparisi.columns.price')"
              alignment="right"
              format="#,##0.00"
              data-type="number"
            />

            <DxColumn
              :width="90"
              data-field="PRICEUNIT"
              :caption="$t('satinalmaSiparisi.columns.unit')"
            />
            <DxColumn
              :width="140"
              data-field="RTESTARIH"
              :caption="$t('satinalmaSiparisi.columns.deliveryDate')"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="true"
              :visible="true"
            />

            <DxColumn
              :width="200"
              data-field="ACIKLAMA"
              :caption="$t('satinalmaSiparisi.columns.description')"
            />

            <DxColumn
              :width="120"
              data-field="STOK47T_ARTNO"
              :caption="$t('satinalmaSiparisi.columns.requestNo')"
            />

            <DxColumn
              :visible="false"
              :width="120"
              data-field="TEDARIKCI"
              :caption="$t('satinalmaSiparisi.columns.preferredSupplier')"
            />
          </DxDataGrid>
        </div>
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
import yaziciServisi from "../../yaziciServisi";
import {
  setupContentAreaHeight,
  teardownContentAreaHeight,
  updateContentHeight,
} from "../dinamicviewer/dinamicContentHeight";
var emitter = require("tiny-emitter/instance");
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
import satinalmaSiparisiMessages from "@/views/Languages/SatinalmaSiparisi.js";

export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxList,
    DxCheckBox,
    DxPopup,
    GrupPopup,
    DxScrollView,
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
    moment,
  },
  data() {
    return {
      gridHeight: 400,
      isLayoutLoading: false,
      pageSizes: [50, 100, 200, 500],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepTurleri: [
        { KOD: "FirmOrder", AD: "FirmOrder" },
        { KOD: "Forecast", AD: "Forecast" },
      ],
      seciliTalepler: [],
      talepPopup: false,
      popupAdd: false,
      silPopup: false,
      odemeTurleri: [],
      kriterShowErrors: false,
      kriterInvalidFields: [],
      opsanOzelTemplateGozuksun: false,
      STOK46E: {
        EVRAKNO: "",
        TARIH: "",
        TARIHG: "",
        CH_KODU: "",
        CH_KODU_AD: "",
        SIPLEILGILINOTLAR_1: "",
        SIPLEILGILINOTLAR_2: "",
        ONAY_DURUM: "",
        SIPIALAN: "",
        SIPIVEREN: "",
        PRICEUNIT: "TL",
        KUR: 1,
        NAKLIYEKOSULLARI: "",
        VADE: 0,
        ODEMETURUKOD: "",
      },
      STOK46T: [
        {
          EVRAKNO: "",
          TRNUM: "",
          SRNUM: "",
          KOD: "",
          AD: "",
          SF_MIKTAR: 0,
          SF_SF_UNIT: "",
          OR_FIYAT: 0,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          KUR: 0,
          PRICEUNIT: "",
          ACIKKAPALI: "",
          RTESTARIH: "",
          NOTE0: "",
          NONSTOK_AD: "",
          TALEPARTNO: "",
        },
      ],
      parabirimleri: null,
      kriterler1: {},
      oncekievrakno: "",
      musteriler: [],
      urunler: [],
      sipiverenler: [],
      selected: "",
      kriterler: {
        barkod: "",
        kodAdSource: {},
      },
      options: [],
      languages: lang,
      secilenMusteri: null,
      secilenUrun: null,
      secilenSipiVeren: null,
      secilenOdemeTuru: null,

      urunsearchInput: "",
      rowCount: 0,
      selectedRows: [],
      urunler: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      talepKurlari: [],
      taleplerRows: [],
      teklifPopup: false,
      teklifSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      Image: "",
      popupImage: false,
      projeler: [],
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
    fiyatlandir() {
      if (
        !this.hasMusteriKriter(this.secilenMusteri) ||
        !this.hasTextKriter(this.STOK46E.CH_KODU)
      ) {
        notify(
          this.$t("satinalmaSiparisi.messages.supplierRequired"),
          "error",
          2222
        );
        return;
      }

      var satirlar = this.dataSource.store()._array;
      if (!satirlar || satirlar.length === 0) {
        notify(
          this.$t("satinalmaSiparisi.messages.noRowsToPrice"),
          "error",
          2222
        );
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: this.$t("satinalmaSiparisi.popups.priceTitle"),
        text: this.$t("satinalmaSiparisi.messages.confirmPricing"),
        acceptText: this.$t("satinalmaSiparisi.buttons.yes"),
        cancelText: this.$t("satinalmaSiparisi.buttons.cancel"),
        accept: () => this.fiyatlandirUygula(),
      });
    },
    async fiyatlandirUygula() {
      this.$vs.loading();
      try {
        var satirlar = this.dataSource.store()._array;
        var tedarikciKod = this.secilenMusteri.KOD;

        for (var i = 0; i < satirlar.length; i++) {
          var satir = satirlar[i];
          if (!this.hasTextKriter(satir.KOD)) {
            continue;
          }

          var teslimTarihi =
            satir.RTESTARIH && String(satir.RTESTARIH).trim() !== ""
              ? moment(satir.RTESTARIH).format("YYYY/MM/DD")
              : moment(new Date()).format("YYYY/MM/DD");

          var kriterler1 = {
            metin1: tedarikciKod,
            metin2: satir.KOD,
            metin3: teslimTarihi,
            queryKey: "FiyatListesindenFiyatGetir",
          };

          var response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            kriterler1
          );
          var degerT = JSON.parse(response.data.data.dataJson);
          console.log("FiyatListesindenFiyatGetir", {
            satir: satir.KOD,
            kriterler: kriterler1,
            sonuc: degerT,
          });

          if (degerT && degerT.length > 0) {
            var fiyatKaydi = degerT[0];
            var fiyat =
              fiyatKaydi.PRICE != null ? fiyatKaydi.PRICE : fiyatKaydi.OR_FIYAT;
            if (fiyat != null && Number(fiyat) > 0) {
              satir.OR_FIYAT = Number(fiyat);

              if (this.hasTextKriter(fiyatKaydi.PRICEUNIT)) {
                satir.PRICEUNIT = String(fiyatKaydi.PRICEUNIT).trim();
              }

              if (this.isYerelParaBirimi(satir.PRICEUNIT)) {
                satir.KUR = 1;
              } else {
                var kurTarih =
                  this.STOK46E.TARIH == ""
                    ? moment(new Date()).format("YYYY/MM/DD")
                    : this.STOK46E.TARIH;
                var kurKriter = {
                  metin1: kurTarih,
                  metin2: satir.PRICEUNIT,
                  queryKey: "BuGununKurunuGetir",
                };
                var kurResponse = await this.$http.post(
                  "v1/Dynamic/GetQueryReplaceData",
                  kurKriter
                );
                var kurDeger = JSON.parse(kurResponse.data.data.dataJson);
                satir.KUR = kurDeger[0].KUR;
              }

              satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
              satir.OR_KDVTUT_EFEKTIF =
                (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
              satir.OR_KDVDAHILTUTAR =
                (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
              satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
            }
          }
        }

        var guncelSatirlar = this.dataSource.store()._array;
        if (guncelSatirlar.length > 0) {
          var ilkParaBirimi = (guncelSatirlar[0].PRICEUNIT || "").trim();
          var tumuAyniParaBirimi = guncelSatirlar.every(
            (s) => (s.PRICEUNIT || "").trim() === ilkParaBirimi
          );
          if (tumuAyniParaBirimi && ilkParaBirimi) {
            this.STOK46E.PRICEUNIT = ilkParaBirimi;
            this.STOK46E.KUR = guncelSatirlar[0].KUR;
          }
        }

        this.dataSource.reload();
      } catch (error) {
        this.$vs.notify({
          title: this.$t("satinalmaSiparisi.messages.error"),
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            error.message,
          color: "red",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },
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
    hasOdemeTuruKriter(value) {
      return value != null && this.hasTextKriter(value.KOD);
    },
    hasKurKriter(value) {
      return value != null && value !== "" && Number(value) !== 0;
    },
    getDefaultParaBirimi() {
      return this.opsanOzelTemplateGozuksun ? "RON" : "TL";
    },
    isYerelParaBirimi(priceunit) {
      const birim = String(priceunit || "")
        .trim()
        .toUpperCase();
      return birim === "TL" || birim === this.getDefaultParaBirimi();
    },
    async getComponentSettings() {
      try {
        var userData = JSON.parse(localStorage.getItem("UserData"));
        var customerIdCode = userData.companies[0].customerId;
        const cevapYetkisi = await this.$http.get(
          "v1/User/GetComponentSettings?Id=" + customerIdCode
        );
        var yetkiKontrol = cevapYetkisi.data.data || [];
        yetkiKontrol.forEach((or) => {
          if (or.key == "OpsanOzelTemplateGozuksun") {
            if (or.value != null && String(or.value).trim() !== "") {
              this.opsanOzelTemplateGozuksun = true;
            }
          }
        });
        if (!this.hasTextKriter(this.STOK46E.EVRAKNO)) {
          this.STOK46E.PRICEUNIT = this.getDefaultParaBirimi();
          this.STOK46E.KUR = 1;
        }
        this.applyOpsanGridVisibility();
      } catch (e) {
        // ayar yoksa mevcut davranış (TL + tüm kolonlar) devam eder
      }
    },
    applyOpsanGridVisibility() {
      if (!this.opsanOzelTemplateGozuksun) return;
      this.$nextTick(() => {
        const grid =
          this.$refs.dataGrid &&
          (this.$refs.dataGrid.instance || this.$refs.dataGrid);
        if (!grid || typeof grid.columnOption !== "function") return;
        [
          "KDV_ORANI",
          "OR_KDVTUT_EFEKTIF",
          "OR_KDVDAHILTUTAR",
          "TL_TUTAR",
          "KUR",
          "SF_IADEALINANMIKTAR",
          "CHPROJENO",
        ].forEach((field) => {
          grid.columnOption(field, "visible", false);
        });
        // Boşalan alan stok adına kalsın
        grid.columnOption("AD", {
          width: undefined,
          minWidth: 350,
        });
      });
    },
    setOdemeTuruByKod(kod) {
      if (!this.hasTextKriter(kod) || !Array.isArray(this.odemeTurleri)) {
        this.secilenOdemeTuru = null;
        return;
      }
      const normalizedKod = String(kod).trim();
      this.secilenOdemeTuru =
        this.odemeTurleri.find(
          (item) =>
            item.KOD != null && String(item.KOD).trim() === normalizedKod
        ) || null;
    },
    odemeTuruDegis(value) {
      this.STOK46E.ODEMETURUKOD = value && value.KOD != null ? value.KOD : "";
    },
    clearKriter(field) {
      if (field === "secilenMusteri") {
        this.secilenMusteri = { AD: "", KOD: "", PRICEUNIT: "" };
        this.STOK46E.CH_KODU = "";
        this.STOK46E.CH_KODU_AD = "";
        return;
      }

      const stok46EFields = [
        "KUR",
        "PRICEUNIT",
        "NAKLIYEKOSULLARI",
        "VADE",
        "ODEMETURUKOD",
        "SIPLEILGILINOTLAR_1",
        "SIPLEILGILINOTLAR_2",
        "SIPIALAN",
        "SIPIVEREN",
      ];
      if (stok46EFields.includes(field)) {
        this.STOK46E[field] = field === "KUR" ? 0 : "";
        if (field === "ODEMETURUKOD") {
          this.secilenOdemeTuru = null;
        }
      }
    },
    isKriterEmpty(field) {
      if (field === "secilenMusteri") {
        return (
          !this.hasMusteriKriter(this.secilenMusteri) ||
          !this.hasTextKriter(this.STOK46E.CH_KODU) ||
          !this.hasTextKriter(this.STOK46E.CH_KODU_AD)
        );
      }
      if (field === "KUR") {
        if (!this.hasKurKriter(this.STOK46E.KUR)) {
          return true;
        }
        return (
          this.hasDepoKriter(this.STOK46E.PRICEUNIT) &&
          !this.isYerelParaBirimi(this.STOK46E.PRICEUNIT) &&
          Number(this.STOK46E.KUR) === 1
        );
      }
      if (field === "PRICEUNIT") {
        return !this.hasDepoKriter(this.STOK46E.PRICEUNIT);
      }
      if (field === "SIPIVEREN") {
        return !this.hasDepoKriter(this.STOK46E.SIPIVEREN);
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
      return ["secilenMusteri", "KUR", "PRICEUNIT", "SIPIVEREN"];
    },
    validateKaydetKriterler() {
      this.kriterShowErrors = true;
      const required = this.getKaydetRequiredKriterler();
      this.kriterInvalidFields = required.filter((field) =>
        this.isKriterEmpty(field)
      );
      return this.kriterInvalidFields.length === 0;
    },
    sanitizeGridState(state) {
      if (!state || !Array.isArray(state.columns)) {
        return state;
      }
      const opsanGizliAlanlar = this.opsanOzelTemplateGozuksun
        ? new Set([
            "KDV_ORANI",
            "OR_KDVTUT_EFEKTIF",
            "OR_KDVDAHILTUTAR",
            "TL_TUTAR",
            "KUR",
            "SF_IADEALINANMIKTAR",
            "CHPROJENO",
          ])
        : null;
      // Kayıtlı caption'lar i18n / kolon eşlemesini bozabiliyor; şablondaki caption geçerli olsun.
      state.columns = state.columns.map((col) => {
        if (!col || typeof col !== "object") {
          return col;
        }
        const next = { ...col };
        delete next.caption;
        if (next.dataField && !next.name) {
          next.name = next.dataField;
        }
        if (
          opsanGizliAlanlar &&
          (opsanGizliAlanlar.has(next.dataField) ||
            opsanGizliAlanlar.has(next.name))
        ) {
          next.visible = false;
        }
        if (
          this.opsanOzelTemplateGozuksun &&
          (next.dataField === "AD" || next.name === "AD")
        ) {
          delete next.width;
          next.minWidth = 350;
        }
        return next;
      });
      return state;
    },
    async onOptionChanged(e) {
      if (this.isLayoutLoading) {
        return;
      }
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
        const grid = e.component;
        const state = this.sanitizeGridState(grid.state());
        await this.saveLayout(state);
      }
    },

    async saveLayout(state) {
      const safeState = this.sanitizeGridState(
        state && typeof state === "object" ? { ...state } : state
      );
      const json = JSON.stringify(safeState);
      var user = JSON.parse(localStorage.getItem("UserData"));

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayout() {
      this.isLayoutLoading = true;
      try {
        const response = await this.$http.get(
          `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
        );
        const json = response.data.data.settingText;
        if (!json) return null;

        const parsedState = JSON.parse(json);
        return this.sanitizeGridState(parsedState);
      } finally {
        this.$nextTick(() => {
          this.isLayoutLoading = false;
          this.applyOpsanGridVisibility();
        });
      }
    },
    async getProjeler() {
      this.kriterler1 = {
        queryKey: "ProjeTanimlariGetirAktifler" /* Proje sorgu getir sorgusu */,
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.projeler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async gunlukKurlariGetir() {
      var tarih = moment(new Date()).format("YYYY/MM/DD");
      var kriterler1 = {
        metin1: tarih,
        queryKey: "BuGununKurlariniGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);

          this.talepKurlari = degerT;
        });
    },
    async teklifler() {
      this.$vs.loading();
      this.teklifSource = new DataSource({
        store: new ArrayStore({
          data: null,
        }),
      });
      var kriterler1 = {
        metin1: "A",
        queryKey: "TeklifListeleriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          degerT.forEach((or) => {
            this.teklifSource
              .store()
              .insert(or)
              .then(() => this.teklifSource.reload());
          });
          this.teklifPopup = true;
          this.$vs.loading.close();
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: this.$t("satinalmaSiparisi.messages.error"),
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    async paraBirimiYeniden(priceunit) {
      var tarih =
        this.STOK46E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK46E.TARIH;
      var kriterler1 = {
        metin1: tarih,
        metin2: priceunit,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.STOK46E.KUR = degerT[0].KUR;
          this.STOK46E.PRICEUNIT = priceunit;
          var satirlar = this.dataSource.store()._array;
          for (var i = 0; i < satirlar.length; i++) {
            var satir = satirlar[i];
            satir.PRICEUNIT = this.STOK46E.PRICEUNIT;
            satir.KUR = degerT[0].KUR;
            satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
            satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
            satir.OR_KDVDAHILTUTAR =
              (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
            satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
          }
        });
    },
    async secilenTeklifleriEkle() {
      var satirlar = this.taleplerRows;

      var kontList = this.dataSource.store()._array;
      if (kontList.length > 0) {
        var kontSatir = kontList[0];
        var farkVarMi = satirlar.some(
          (x) =>
            (x.PRICEUNIT || "").trim() !== (kontSatir.PRICEUNIT || "").trim()
        );
        if (farkVarMi) {
          notify(
            this.$t("satinalmaSiparisi.messages.differentCurrencies"),
            "error",
            4000
          );
          return;
        }
      }

      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];
        if (!this.isYerelParaBirimi(or.PRICEUNIT)) {
          var kur = this.talepKurlari.find(
            (x) => x.PRICEUNIT.trim() === or.PRICEUNIT.trim()
          );
        } else {
          var kur = {
            KUR: 1,
            PRICEUNIT: this.getDefaultParaBirimi(),
          };
        }

        var tutar = or.SF_MIKTAR * or.OR_FIYAT;
        var kdv = (or.KDV * tutar) / 100;
        var kdvli = (or.KDV * tutar) / 100 + tutar;
        or.SF_MIKTAR * or.OR_FIYAT;
        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.BIRIM,
          OR_FIYAT: or.OR_FIYAT,
          KUR: kur.KUR,
          PRICEUNIT: or.PRICEUNIT,
          RTESTARIH: or.RTESTARIH,
          TALEPARTNO: or.STOK47T_ARTNO,
          EVRAKNO: this.STOK46E.EVRAKNO,
          OR_TUTAR: tutar,
          TL_TUTAR: tutar * kur.KUR,
          NOTE0: "",
          NONSTOK_AD: or.NONSTOK_AD || "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          KDV_ORANI: or.KDV,
          OR_KDVTUT_EFEKTIF: kdv,
          OR_KDVDAHILTUTAR: kdvli,
          REFTEXT01: or.EVRAKNO,
          REFTEXT02: or.TRNUM,
          CHPROJENO: or.CHPROJENO,
          ORDERTYPE: or.ORDERTYPE,
        });

        if (i === satirlar.length - 1) {
          await this.paraBirimiYeniden(or.PRICEUNIT);
          var cari = {
            KOD: or.CH_KODU,
            AD: or.CH_AD,
            PRICEUNIT: or.PRICEUNIT,
          };

          if (
            (or.CH_AD || "").trim() !== "" &&
            (or.CH_KODU || "").trim() !== ""
          ) {
            const trimmedKodu = or.CH_KODU.trim();

            const zatenVar = this.musteriler.some(
              (c) => (c.KOD || "").trim() === trimmedKodu
            );

            if (this.secilenMusteri == null) {
              this.secilenMusteri = cari;
              this.STOK46E.CH_KODU = or.CH_KODU;
              this.STOK46E.CH_KODU_AD = or.CH_AD;
              this.STOK46E.PRICEUNIT = or.PRICEUNIT;
            } else {
              if (this.secilenMusteri.CH_KODU == "") {
                this.secilenMusteri = cari;
              }
            }
            if (!zatenVar) {
              const cari = {
                KOD: trimmedKodu,
                AD: or.CH_AD.trim(),
                PRICEUNIT: or.PRICEUNIT,
              };
              this.musteriler.push(cari);
            }
          }
        }
      }

      this.dataSource.reload();
      this.taleplerRows = [];
      this.teklifPopup = false;
    },
    teklifonSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.taleplerRows = selectedRowsData;
    },

    //
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async editRecord(e) {
      var satir = e.data;
      satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;

      satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
      satir.OR_KDVDAHILTUTAR =
        (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;

      satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
    },
    async SelectProduct(e) {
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
              CHPROJENO: "",
              ORDERTYPE: null,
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
    //
    async closePopup() {
      this.silPopup = false;
    },
    async removeTip(e) {
      var silinecek = e.data;
      if (silinecek.KAPANAN > 0) {
        notify(
          this.$t("satinalmaSiparisi.messages.deliveryNoteExists"),
          "error",
          2222
        );
        return;
      } else {
        this.dataSource.store()._array.forEach((key) => {
          this.dataSource.store().remove(silinecek.ID);
        });
        this.dataSource.reload();
      }
    },

    async talepler() {
      this.$vs.loading();
      this.talepSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      var kriterler1 = {
        queryKey: "Stok46TalepListesi",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);

          degerT.forEach((or) => {
            this.talepSource
              .store()
              .insert(or)
              .then(() => this.talepSource.reload());
          });
          this.$vs.loading.close();
          this.talepPopup = true;
        });
    },
    // Talepleri eklediğimiz yer
    async secilenleriEkle() {
      this.seciliTalepler.forEach((s) => {
        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: s.KOD,
          AD: s.AD,
          SF_MIKTAR: s.BAKIYE,
          SF_SF_UNIT: s.BIRIM,
          OR_FIYAT: 0,
          KUR: this.STOK46E.KUR,
          PRICEUNIT: this.STOK46E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: s.ARTNO,
          EVRAKNO: this.STOK46E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          NONSTOK_AD: s.NONSTOK_AD || "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          KDV_ORANI: s.KDV,
          OR_KDVTUT_EFEKTIF: 0,
          OR_KDVDAHILTUTAR: 0,
          CHPROJENO: s.CHPROJENO,
          ORDERTYPE: s.ORDERTYPE,
        });
      });
      this.dataSource.reload();
      this.talepPopup = false;
    },
    async satirstatuSec(data) {
      //console.log(data, "geldi");
    },
    onSelectionChanged({ selectedRowKeys, selectedRowsData }) {
      this.seciliTalepler = selectedRowsData;
    },
    async parabirimDegis() {
      var tarih =
        this.STOK46E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK46E.TARIH;
      var kriterler1 = {
        metin1: tarih,
        metin2: this.STOK46E.PRICEUNIT,
        queryKey: "BuGununKurunuGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);
          this.STOK46E.KUR = degerT[0].KUR;
          var satirlar = this.dataSource.store()._array;
          for (var i = 0; i < satirlar.length; i++) {
            var satir = satirlar[i];
            satir.PRICEUNIT = this.STOK46E.PRICEUNIT;
            satir.KUR = degerT[0].KUR;
            satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
            satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
            satir.OR_KDVDAHILTUTAR =
              (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
            satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
          }
        });
    },
    kurCikis() {
      var satirlar = this.dataSource.store()._array;
      for (var i = 0; i < satirlar.length; i++) {
        var satir = satirlar[i];
        satir.KUR = this.STOK46E.KUR;
        satir.OR_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT;
        satir.OR_KDVTUT_EFEKTIF = (satir.KDV_ORANI * satir.OR_TUTAR) / 100;
        satir.OR_KDVDAHILTUTAR =
          (satir.KDV_ORANI * satir.OR_TUTAR) / 100 + satir.OR_TUTAR;
        satir.TL_TUTAR = satir.SF_MIKTAR * satir.OR_FIYAT * satir.KUR;
      }
    },

    async getParaBirimleri() {
      if (this.parabirimleri == null) {
        this.kriterler1 = {
          queryKey: "ParaBirimleriniGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.parabirimleri = JSON.parse(response.data.data.dataJson);
        }
      }
    },
    musterionSearch(search, loading) {
      if (search.length >= 4) {
        loading(true);
        this.musterisearch(loading, search, this);
      }
    },
    musterisearch(loading, search, vm) {
      this.kriterler1 = {
        metin1: search,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async musteriCikis() {
      this.STOK46E.CH_KODU = this.secilenMusteri.KOD;
      this.STOK46E.CH_KODU_AD = this.secilenMusteri.AD;
      this.STOK46E.PRICEUNIT = this.secilenMusteri.PRICEUNIT;
      await this.ekBilgileriGetir(this.STOK46E.CH_KODU);
      await this.kuruBul(this.STOK46E.PRICEUNIT);
    },
    async kuruBul(parabirimi) {
      var tarih =
        this.STOK46E.TARIH == ""
          ? moment(new Date()).format("YYYY/MM/DD")
          : this.STOK46E.TARIH;
      if (this.isYerelParaBirimi(parabirimi)) {
        this.STOK46E.KUR = 1;
      } else {
        if (this.STOK46E.KUR == 1 || this.STOK46E.KUR == 0) {
          var kriterler1 = {
            metin1: tarih,
            metin2: parabirimi,
            queryKey: "BuGununKurunuGetir",
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
            .then((response) => {
              var degerT = JSON.parse(response.data.data.dataJson);
              this.STOK46E.KUR = degerT[0].KUR;
            });
        }
      }
    },
    async ekBilgileriGetir(tedarikci) {
      var kriterler1 = {
        metin1: tedarikci,
        queryKey: "CariEkBilgileriGetir",
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
        .then((response) => {
          var degerT = JSON.parse(response.data.data.dataJson);

          if (degerT.length > 0) {
            this.STOK46E.VADE = degerT[0].VADE;
            this.STOK46E.PRICEUNIT = degerT[0].PRICEUNIT;
            this.STOK46E.ODEMETURUKOD = degerT[0].ODEMETURUKOD;
            this.setOdemeTuruByKod(this.STOK46E.ODEMETURUKOD);
          } else {
            notify(
              this.$t("satinalmaSiparisi.messages.supplierPaymentNotFound"),
              "warning",
              4000
            );
          }
        });
    },

    async getPersoneller() {
      this.kriterler1 = {
        queryKey: "Pers00AdSource",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sipiverenler = JSON.parse(response.data.data.dataJson);
    },
    async yeniSiparis() {
      this.EkranTemizle();
    },
    async kaydet() {
      this.validateKaydetKriterler();
      if (
        this.STOK46E.CH_KODU == "" ||
        this.STOK46E.CH_KODU_AD == "" ||
        this.STOK46E.CH_KODU == null ||
        this.STOK46E.CH_KODU_AD == null
      ) {
        notify(
          this.$t("satinalmaSiparisi.messages.supplierRequired"),
          "error",
          2222
        );
        return;
      }
      /* if (
        this.STOK46E.KUR == "" ||
        this.STOK46E.KUR == null ||
        this.STOK46E.KUR == 0
      ) {
        notify(this.$t("satinalmaSiparisi.messages.enterExchangeRate"), "error", 2222);
        return;
      }

      if (this.STOK46E.PRICEUNIT.trim() != "TL") {
        if (
          this.STOK46E.KUR == "" ||
          this.STOK46E.KUR == null ||
          this.STOK46E.KUR == 1
        ) {
          notify(this.$t("satinalmaSiparisi.messages.enterExchangeRate"), "error", 2222);
          return;
        }
      }*/
      if (this.STOK46E.PRICEUNIT == "" || this.STOK46E.PRICEUNIT == null) {
        notify(
          this.$t("satinalmaSiparisi.messages.selectCurrency"),
          "error",
          2222
        );
        return;
      }
      if (this.STOK46E.SIPIVEREN == "" || this.STOK46E.SIPIVEREN == null) {
        notify(
          this.$t("satinalmaSiparisi.messages.selectOrderPlacer"),
          "error",
          2222
        );
        return;
      }
      if (
        this.STOK46E.NAKLIYEKOSULLARI == "" ||
        this.STOK46E.NAKLIYEKOSULLARI == null
      ) {
        this.STOK46E.NAKLIYEKOSULLARI = "";
      }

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
            this.$t("satinalmaSiparisi.messages.orderQtyCannotBeZero"),
            "error",
            2000
          );
          return;
        }
        if (satir.OR_FIYAT == 0 || satir.OR_FIYAT < 0) {
          notify(
            this.$t("satinalmaSiparisi.messages.unitPriceCannotBeZero"),
            "error",
            2000
          );
          return;
        }
        if (satir.RTESTARIH == "" || satir.RTESTARIH == null) {
          notify(
            this.$t("satinalmaSiparisi.messages.dateRequired"),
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
            this.$t("satinalmaSiparisi.messages.nonStockNameRequired"),
            "error",
            3000
          );
          return;
        }
      }

      const req = [];

      satirdata.forEach((or) => {
        const reqItem = {
          EVRAKNO: or.EVRAKNO,
          ACIKKAPALI: or.ACIKKAPALI,
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: or.SF_MIKTAR,
          SF_SF_UNIT: or.SF_SF_UNIT,
          OR_FIYAT: or.OR_FIYAT,
          OR_TUTAR: or.OR_TUTAR,
          TL_TUTAR: or.TL_TUTAR,
          KUR: or.KUR,
          PRICEUNIT: or.PRICEUNIT,
          TALEPARTNO: or.TALEPARTNO,
          RTESTARIH: or.RTESTARIH,
          TRNUM: or.TRNUM,
          SRNUM: or.SRNUM,
          NOTE0: or.NOTE0,
          NONSTOK_AD: or.NONSTOK_AD,
          OR_KDVDAHILTUTAR: or.OR_KDVDAHILTUTAR,
          KDV_ORANI: or.KDV_ORANI,
          OR_KDVTUT_EFEKTIF: or.OR_KDVTUT_EFEKTIF,
          ID: or.ID,
          REFTEXT01: or.REFTEXT01,
          REFTEXT02: or.REFTEXT02,
          CHPROJENO: or.CHPROJENO,
          ORDERTYPE: or.ORDERTYPE,
        };
        req.push(reqItem);
      });
      // console.log(req);
      if (this.STOK46E.SIPLEILGILINOTLAR_1 == undefined) {
        this.STOK46E.SIPLEILGILINOTLAR_1 = " ";
      }
      if (this.STOK46E.SIPLEILGILINOTLAR_2 == undefined) {
        this.STOK46E.SIPLEILGILINOTLAR_2 = " ";
      }
      if (this.STOK46E.SIPIALAN == undefined) {
        this.STOK46E.SIPIALAN = " ";
      }
      var jsonmodel = {
        EVRAKNO: this.STOK46E.EVRAKNO,
        MUSTERIKODU: this.STOK46E.CH_KODU,
        SIPLEILGILINOTLAR_1:
          this.STOK46E.SIPLEILGILINOTLAR_1 == ""
            ? " "
            : this.STOK46E.SIPLEILGILINOTLAR_1,
        SIPLEILGILINOTLAR_2:
          this.STOK46E.SIPLEILGILINOTLAR_2 == ""
            ? " "
            : this.STOK46E.SIPLEILGILINOTLAR_2,
        SIPIALAN: this.STOK46E.SIPIALAN == "" ? " " : this.STOK46E.SIPIALAN,
        SIPIVEREN: this.STOK46E.SIPIVEREN,
        NAKLIYEKOSULLARI: this.STOK46E.NAKLIYEKOSULLARI,
        TARIH: this.STOK46E.TARIH,
        CH_KODU: this.STOK46E.CH_KODU,
        CH_KODU_AD: this.STOK46E.CH_KODU_AD,
        PRICEUNIT: this.STOK46E.PRICEUNIT,
        KUR: this.STOK46E.KUR,
        ODEMETURUKOD: this.STOK46E.ODEMETURUKOD,
        VADE: this.STOK46E.VADE,
        data: req,
      };
      var jsonconvert = JSON.stringify(jsonmodel);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "SatinalmaSiparisiOlustur",
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);

      this.$vs.loading.close();
      var response = JSON.parse(response0.data.data);
      //console.log(response);
      this.$vs.loading.close();
      if (response == null) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: this.$t("satinalmaSiparisi.messages.error"),
          text: this.$t("satinalmaSiparisi.messages.documentProcessError"),
          acceptText: this.$t("satinalmaSiparisi.buttons.close"),
          accept: null,
        });
        return;
      }

      if (response.result == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: this.$t("satinalmaSiparisi.messages.error"),
          text: response.message,
          acceptText: this.$t("satinalmaSiparisi.buttons.close"),
          accept: null,
        });
      } else {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "success",
          title: this.$t("satinalmaSiparisi.messages.success"),
          text: this.$t("satinalmaSiparisi.messages.operationSuccessFull"),
          acceptText: this.$t("satinalmaSiparisi.buttons.close"),
          accept: null,
        });
        this.EvrakYukle(response.data, "");
      }
    },
    async EvrakSil() {
      var satirdata = this.dataSource.store()._array;
      for (let i = 0; i < satirdata.length; i++) {
        const satir = satirdata[i];
        if (satir.KAPANAN > 0) {
          this.$vs.dialog({
            color: "danger",
            title: this.$t("satinalmaSiparisi.messages.error"),
            text: this.$t(
              "satinalmaSiparisi.messages.deliveryNoteBlocksDelete"
            ),
            acceptText: this.$t("satinalmaSiparisi.buttons.close"),
            accept: async () => {
              this.closePopup();
            },
          });
          return;
        }
      }

      this.oncekievrakno = this.STOK46E.EVRAKNO;
      var kriterler2 = {
        ModulName: "STOK46",
        DocNo: this.STOK46E.EVRAKNO,
      };

      var request = {
        FunctionName: "EvrakSil",
        MacroName: "D7KSUP010",
        JsonParams: JSON.stringify(kriterler2),
      };
      this.$vs.loading();
      var response0 = await this.$http.post("Com/MacroRunnerWithAuth", request);
      var response = JSON.parse(response0.data.data);
      this.$vs.loading.close();
      if (response.result == false) {
        this.$vs.dialog({
          color: "danger",
          title: this.$t("satinalmaSiparisi.messages.error"),
          text: response.message,
          acceptText: this.$t("satinalmaSiparisi.buttons.close"),
          accept: null,
        });
      } else {
        this.EkranTemizle();
        this.closePopup();
      }
    },
    async EkranTemizle() {
      this.STOK46E.EVRAKNO = "";
      this.secilenMusteri = {
        AD: "",
        KOD: "",
        PRICEUNIT: "",
      };
      this.STOK46E.SIPLEILGILINOTLAR_1 = "";
      this.STOK46E.SIPLEILGILINOTLAR_2 = "";
      this.STOK46E.ONAY_DURUM = "";
      this.secilenSipiVeren = {
        AD: "",
        KOD: "",
      };
      this.STOK46E.SIPIVEREN = "";
      this.STOK46E.NAKLIYEKOSULLARI = "";

      this.STOK46E.VADE = 0;
      this.STOK46E.ODEMETURUKOD = "";
      this.secilenOdemeTuru = null;
      this.STOK46E.TARIH = "";
      this.STOK46E.TARIHG = "";
      this.STOK46E.KUR = 1;
      this.STOK46E.PRICEUNIT = this.getDefaultParaBirimi();
      this.STOK46E.CH_KODU = "";
      this.STOK46E.CH_KODU_AD = "";
      this.STOK46E.SIPIALAN = "";
      this.kriterShowErrors = false;
      this.kriterInvalidFields = [];

      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      emitter.emit("EvrakDocumentNo", this.STOK46E.EVRAKNO);
      this.$nextTick(() => this.updateGridHeight());
    },
    async IlkEvrakaGit() {
      this.EvrakYukle("", "ilkevrak");
    },
    async SonEvrakaGit() {
      this.EvrakYukle("", "sonevrak");
    },
    async BirOncekiEvrakaGit() {
      var evrakno = this.STOK46E.EVRAKNO;
      if (this.STOK46E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "bironceki");
    },
    async BirSonrakiEvrakaGit() {
      var evrakno = this.STOK46E.EVRAKNO;
      if (this.STOK46E.EVRAKNO == "") {
        evrakno = this.oncekievrakno;
      }
      this.EvrakYukle(evrakno, "birsonraki");
    },
    async EvrakYukle(evrakno, islem) {
      this.EkranTemizle();
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (islem == "sonevrak") {
        this.kriterler1 = {
          metin1: "STOK46E",
          queryKey: "SonEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "ilkevrak") {
        this.kriterler1 = {
          metin1: "STOK46E",
          queryKey: "IlkEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "bironceki") {
        this.kriterler1 = {
          metin1: "STOK46E WHERE",
          metin2: evrakno,
          queryKey: "BirOncekiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "birsonraki") {
        this.kriterler1 = {
          metin1: "STOK46E WHERE",
          metin2: evrakno,
          queryKey: "BirSonrakiEvrakNoGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        var deger = JSON.parse(response.data.data.dataJson);
        if (deger.length > 0) {
          this.STOK46E.EVRAKNO = (
            "          " + deger[0].EVRAKNO.trim()
          ).substr(-10);
        }
      } else if (islem == "") {
        this.STOK46E.EVRAKNO = ("          " + evrakno).substr(-10);
      }

      if (evrakno != "" && this.STOK46E.EVRAKNO == "") {
        this.STOK46E.EVRAKNO = evrakno;
      }

      if (this.STOK46E.EVRAKNO != "") {
        this.kriterler1 = {
          metin1: this.STOK46E.EVRAKNO,
          queryKey: "Stok46ESiparisEvrakGetir",
        };

        await this.$http
          .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
          .then(async (response) => {
            this.$vs.loading.close();
            if (response.status == 200) {
              var evrak = JSON.parse(response.data.data.dataJson);

              this.secilenMusteri = {
                AD: evrak[0].MUSTERIKODU_AD,
                KOD: evrak[0].MUSTERIKODU,
              };
              this.secilenSipiVeren = {
                AD: evrak[0].SIPIVEREN,
                KOD: evrak[0].SIPIVEREN,
              };
              this.STOK46E.NAKLIYEKOSULLARI = evrak[0].NAKLIYEKOSULLARI;
              this.STOK46E.SIPIALAN = evrak[0].SIPIALAN;
              this.STOK46E.SIPIVEREN = evrak[0].SIPIVEREN;
              // console.log(evrak[0]);
              this.STOK46E.TARIH = evrak[0].TARIH;
              this.STOK46E.TARIHG = moment(evrak[0].TARIH).format("DD/MM/YYYY");
              this.STOK46E.PRICEUNIT = evrak[0].PRICEUNIT;
              this.STOK46E.KUR = evrak[0].KUR;
              this.STOK46E.SIPLEILGILINOTLAR_1 = evrak[0].SIPLEILGILINOTLAR_1;
              this.STOK46E.SIPLEILGILINOTLAR_2 = evrak[0].SIPLEILGILINOTLAR_2;
              this.STOK46E.ONAY_DURUM = evrak[0].ONAY_DURUM || "";
              this.STOK46E.CH_KODU = evrak[0].CH_KODU;
              this.STOK46E.CH_KODU_AD = evrak[0].CH_KODU_AD;

              this.STOK46E.ODEMETURUKOD =
                evrak[0].ODEMETURUKOD ||
                evrak[0].ODEMETURU ||
                evrak[0].ODEMETURU_KOD ||
                "";
              this.setOdemeTuruByKod(this.STOK46E.ODEMETURUKOD);
              this.STOK46E.VADE = evrak[0].VADE;

              //  console.log(evrak);
              var kriterler1 = {
                metin1: this.STOK46E.EVRAKNO,
                queryKey: "Stok46tSiparisSatirlariGetir",
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", kriterler1)
                .then((resX) => {
                  var degerT = JSON.parse(resX.data.data.dataJson);

                  degerT.forEach((or) => {
                    this.dataSource
                      .store()
                      .insert(or)
                      .then(() => {
                        this.dataSource.reload();
                        this.$nextTick(() => this.updateGridHeight());
                      });
                  });
                })
                .catch((er) => {
                  this.$vs.loading.close();
                  this.$vs.notify({
                    title: this.$t("satinalmaSiparisi.messages.error"),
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
              title: this.$t("satinalmaSiparisi.messages.error"),
              text: error.response.data.Message,
              color: "red",
              position: "top-center",
            });
          });
      }
      emitter.emit("EvrakDocumentNo", this.STOK46E.EVRAKNO);
      yaziciServisi.evrakSec(this.STOK46E.EVRAKNO, this.comp.key, this.$http);
      this.$nextTick(() => this.updateGridHeight());
    },

    // yeni satır ürün eklediği yer
    async popupUrunGoster() {
      var satirlar = this.selectedRows;
      for (var i = 0; i < satirlar.length; i++) {
        var or = satirlar[i];

        this.dataSource.store().insert({
          ACIKKAPALI: "A",
          KOD: or.KOD,
          AD: or.AD,
          SF_MIKTAR: 0,
          SF_SF_UNIT: or.IUNIT,
          OR_FIYAT: 0,
          KUR: this.STOK46E.KUR,
          PRICEUNIT: this.STOK46E.PRICEUNIT,
          RTESTARIH: this.formatDate(new Date()),
          TALEPARTNO: "",
          EVRAKNO: this.STOK46E.EVRAKNO,
          OR_TUTAR: 0,
          TL_TUTAR: 0,
          NOTE0: "",
          NONSTOK_AD: "",
          TRNUM: "",
          SRNUM: "",
          KAPANAN: 0,
          KDV_ORANI: or.KDV,
          OR_KDVTUT_EFEKTIF: 0,
          OR_KDVDAHILTUTAR: 0,
        });
      }

      this.dataSource.reload();
      this.selectedRows = [];
      this.popupAdd = false;
      this.$nextTick(() => this.updateGridHeight());
    },
    formatDate(newDate) {
      return moment(newDate).format("YYYY/MM/DD");
    },
    async evrakYazdir() {
      // console.log(this.STOK46E);
      // console.log(this.dataSource.store()._array);
    },
    async getOdemeTurleri() {
      this.kriterler1 = {
        queryKey: "TexCariKartTanimlariOdemeTuruGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.odemeTurleri = JSON.parse(response.data.data.dataJson);
      this.setOdemeTuruByKod(this.STOK46E.ODEMETURUKOD);
    },
  },
  created() {
    if (this.$i18n && satinalmaSiparisiMessages) {
      Object.keys(satinalmaSiparisiMessages).forEach((locale) => {
        this.$i18n.mergeLocaleMessage(
          locale,
          satinalmaSiparisiMessages[locale]
        );
      });
    }
    this.getOdemeTurleri();
    this.getParaBirimleri();
    this.getPersoneller();
    this.gunlukKurlariGetir();
    this.getProjeler();
    this.getComponentSettings();
    var self = this;
    emitter.on("EvragiYukleSTOK46", function (evrakno) {
      self.EvrakYukle(evrakno, "");
    });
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
<style>
.ColumnsColor {
  background-color: #f8f8ff;
}
</style>
<style scoped>
.ColumnsAutomatic {
  background-color: gray;
}
</style>

<style>
#satinalma-siparisi-page .kriter-input-wrap {
  position: relative;
}

#satinalma-siparisi-page {
  --kriter-field-height: 36px;
}

#satinalma-siparisi-page .satinalma-siparisi-form-panel {
  padding-top: 0;
}

#satinalma-siparisi-page .satinalma-siparisi-belge-row {
  margin-left: -4px;
  margin-right: -4px;
}

#satinalma-siparisi-page .satinalma-siparisi-belge-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#satinalma-siparisi-page .satinalma-siparisi-kriter-row {
  margin-left: -4px;
  margin-right: -4px;
  margin-top: 2px;
}

#satinalma-siparisi-page .satinalma-siparisi-kriter-row > .vx-col {
  padding-left: 4px;
  padding-right: 4px;
}

#satinalma-siparisi-page .kriter-label {
  display: block;
  margin: 0 0 2px 0;
  padding: 0;
  line-height: 1.2;
  font-size: 0.85rem;
}

#satinalma-siparisi-page .kriter-label-error {
  color: #ea5455 !important;
}

#satinalma-siparisi-page .kriter-input-wrap .vs-con-input,
#satinalma-siparisi-page .kriter-input-wrap .vs-con-input-label,
#satinalma-siparisi-page .vs-con-input.kriter-input,
#satinalma-siparisi-page .vs-con-input-label.kriter-input {
  width: 100%;
  margin-bottom: 0 !important;
}

#satinalma-siparisi-page .kriter-input-wrap .kriter-input .vs-input--input,
#satinalma-siparisi-page .vs-input.kriter-input .vs-input--input {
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

#satinalma-siparisi-page .vs-input.kriter-input[disabled] .vs-input--input {
  padding-right: 9px !important;
}

#satinalma-siparisi-page .vs-input.kriter-input--onay-durum .vs-input--input {
  color: #e53935 !important;
  font-weight: 600;
  -webkit-text-fill-color: #e53935 !important;
  opacity: 1 !important;
}

#satinalma-siparisi-page .kriter-select-wrap .con-select {
  width: 100%;
  height: var(--kriter-field-height);
  min-height: var(--kriter-field-height);
  margin-bottom: 0 !important;
}

#satinalma-siparisi-page .kriter-select-wrap .vs-select {
  width: 100%;
}

#satinalma-siparisi-page .kriter-select-wrap .vs-select--input,
#satinalma-siparisi-page .kriter-select-wrap input.vs-select--input {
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

#satinalma-siparisi-page .kriter-v-select-wrap .kriter-v-select {
  width: 100%;
}

#satinalma-siparisi-page .kriter-v-select-wrap .vs__dropdown-toggle {
  min-height: var(--kriter-field-height);
  height: var(--kriter-field-height);
  padding-top: 0;
  padding-bottom: 0;
  padding-right: 0;
  border-radius: 4px;
  font-size: 14px;
}

#satinalma-siparisi-page .kriter-v-select-wrap .vs__selected-options {
  min-height: calc(var(--kriter-field-height) - 2px);
  padding: 0 4px;
  flex-wrap: nowrap;
  overflow: hidden;
}

#satinalma-siparisi-page .kriter-v-select-wrap .vs__selected {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#satinalma-siparisi-page .kriter-v-select-wrap .vs__search {
  min-width: 0;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

#satinalma-siparisi-page .kriter-v-select-wrap .vs__actions {
  padding: 0 6px 0 2px;
}

#satinalma-siparisi-page .kriter-input-wrap .kriter-clear-btn {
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
  line-height: 14px;
  padding: 0;
  cursor: pointer;
  z-index: 2;
}

#satinalma-siparisi-page
  .kriter-input-wrap.kriter-select-wrap
  .kriter-clear-btn {
  right: 24px;
}

#satinalma-siparisi-page .kriter-input-wrap .kriter-clear-btn:hover {
  color: #ea5455;
}

#selectMethod {
  font-size: 11px;
  padding: 0px;
  margin: 0px;
}

#vsselectMethod {
  font-size: 11px;
}

#vsinputMethod {
  font-size: 14px !important;
  padding: 7px !important;
}
</style>
