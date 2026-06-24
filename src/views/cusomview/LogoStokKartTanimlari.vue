<template>
  <div>
    <div class="vx-col w-full">
      <DxDataGrid
        ref="stokGrid"
        :data-source="stokDataSource"
        :remote-operations="false"
        :show-borders="true"
        :show-row-lines="true"
        :show-column-lines="true"
        :row-alternation-enabled="true"
        :hover-state-enabled="true"
        :column-auto-width="true"
        :word-wrap-enabled="true"
        :column-hiding-enabled="false"
        :allow-column-reordering="true"
        :allow-column-resizing="true"
        height="75vh"
        key-expr="KOD"
        no-data-text="Listelemek için Listele butonuna basınız..."
      >
        <DxLoadPanel :enabled="false" />

        <DxGroupPanel
          :visible="true"
          empty-panel-text="Gruplamak için kolon başlığını buraya sürükleyin"
        />
        <DxGrouping :auto-expand-all="false" />

        <DxToolbar>
          <DxItem name="searchPanel" location="after" locate-in-menu="never" />
          <DxItem
            name="columnChooserButton"
            location="after"
            locate-in-menu="never"
          />
          <DxItem name="exportButton" location="after" locate-in-menu="never" />
          <DxItem
            location="after"
            template="yeniStokTemplate"
            locate-in-menu="never"
          />
          <DxItem
            location="after"
            template="listeleTemplate"
            locate-in-menu="never"
          />
        </DxToolbar>

        <template #yeniStokTemplate>
          <vs-button
            color="success"
            type="filled"
            icon-pack="feather"
            icon="icon-plus"
            :disabled="isLoading"
            @click="openNewStockPopup"
          />
        </template>

        <template #listeleTemplate>
          <vs-button
            color="primary"
            type="filled"
            icon-pack="feather"
            icon="icon-refresh-cw"
            :disabled="isLoading"
            @click="refreshGrid"
          >
            Listele
          </vs-button>
        </template>

        <DxSearchPanel :visible="true" :width="260" placeholder="Stok ara..." />
        <DxExport :enabled="true" :allow-export-selected-data="false" />
        <DxColumnChooser :enabled="true" />
        <DxColumnFixing :enabled="true" />
        <DxHeaderFilter :visible="true" />
        <DxFilterRow :visible="true" />
        <DxScrolling mode="standard" />
        <DxPaging :page-size="pageSize" />

        <DxPager
          :visible="true"
          :show-page-size-selector="true"
          :allowed-page-sizes="pageSizes"
          :show-info="true"
          :show-navigation-buttons="true"
          info-text="Sayfa {0} / {1}"
        />

        <DxColumn data-field="KOD" caption="Stok Kodu" :min-width="140" />
        <DxColumn data-field="AD" caption="Stok Adı" :min-width="260" />
        <DxColumn data-field="KARTTIPI" caption="Kart Tipi Kod" :width="110" />
        <DxColumn
          data-field="KARTTIPI_AD"
          caption="Kart Tipi"
          :min-width="160"
        />

        <DxColumn
          data-field="KDV"
          caption="KDV %"
          data-type="number"
          :format="{ type: 'fixedPoint', precision: 2 }"
          :width="90"
        />

        <DxColumn
          data-field="SATINALMATOLERANSI"
          caption="Satın Alma Toleransı"
          data-type="number"
          :format="{ type: 'fixedPoint', precision: 2 }"
          :width="160"
        />

        <DxColumn
          data-field="BIRIMSETI"
          caption="Birim Seti Kod"
          :width="130"
        />
        <DxColumn
          data-field="BIRIMSETI_AD"
          caption="Birim Seti Adı"
          :min-width="180"
        />

        <DxColumn
          data-field="IUNIT_AD"
          caption="Ana Birim Adı"
          :min-width="150"
        />

        <DxColumn data-field="EN" caption="En" data-type="number" :width="90" />
        <DxColumn data-field="EN_BIRIM" caption="En Birim" :width="100" />
        <DxColumn
          data-field="BOY"
          caption="Boy"
          data-type="number"
          :width="90"
        />
        <DxColumn data-field="BOY_BIRIM" caption="Boy Birim" :width="100" />
        <DxColumn
          data-field="YUKSEKLIK"
          caption="Yükseklik"
          data-type="number"
          :width="110"
        />
        <DxColumn
          data-field="YUKSEKLIK_BIRIM"
          caption="Yükseklik Birim"
          :width="135"
        />
        <DxColumn
          data-field="ALAN"
          caption="Alan"
          data-type="number"
          :width="90"
        />
        <DxColumn data-field="ALAN_BIRIM" caption="Alan Birim" :width="110" />
        <DxColumn
          data-field="NET_HACIM"
          caption="Net Hacim"
          data-type="number"
          :width="115"
        />
        <DxColumn
          data-field="NET_HACIM_BIRIM"
          caption="Net Hacim Birim"
          :width="145"
        />
        <DxColumn
          data-field="BRUT_HACIM"
          caption="Brüt Hacim"
          data-type="number"
          :width="120"
        />
        <DxColumn
          data-field="BRUT_HACIM_BIRIM"
          caption="Brüt Hacim Birim"
          :width="150"
        />
        <DxColumn
          data-field="NET_AGIRLIK"
          caption="Net Ağırlık"
          data-type="number"
          :width="120"
        />
        <DxColumn
          data-field="NET_AGIRLIK_BIRIM"
          caption="Net Ağırlık Birim"
          :width="155"
        />
        <DxColumn
          data-field="BRUT_AGIRLIK"
          caption="Brüt Ağırlık"
          data-type="number"
          :width="125"
        />
        <DxColumn
          data-field="BRUT_AGIRLIK_BIRIM"
          caption="Brüt Ağırlık Birim"
          :width="160"
        />

        <DxColumn data-field="GK_1_AD" caption="Özel Kod 1" :width="120" />
        <DxColumn data-field="GK_2_AD" caption="Özel Kod 2" :width="120" />
        <DxColumn data-field="GK_3_AD" caption="Özel Kod 3" :width="120" />
        <DxColumn data-field="GK_4_AD" caption="Özel Kod 4" :width="120" />
        <DxColumn data-field="GK_5_AD" caption="Özel Kod 5" :width="120" />

        <DxColumn
          caption="İşlem"
          cell-template="actionsCell"
          :width="120"
          alignment="center"
          :allow-search="false"
          :allow-sorting="false"
          :allow-filtering="false"
          :fixed="true"
          fixed-position="right"
        />

        <template #actionsCell="{ data }">
          <div class="flex items-center justify-center">
            <vx-tooltip text="Düzenle">
              <vs-button
                radius
                size="medium"
                color="warning"
                type="filled"
                icon-pack="feather"
                icon="icon-edit-2"
                class="mr-1"
                @click="editStock(data.data)"
              />
            </vx-tooltip>

            <vx-tooltip text="Sil">
              <vs-button
                radius
                size="medium"
                color="danger"
                type="filled"
                icon-pack="feather"
                icon="icon-trash-2"
                @click="deleteStock(data.data)"
              />
            </vx-tooltip>
          </div>
        </template>
      </DxDataGrid>
    </div>

    <vs-popup
      class="logo-stok-popup"
      :title="isEditMode ? 'Stok Düzenle' : 'Stok Ekle'"
      :active.sync="stockPopupVisible"
      @close="closeStockPopup"
    >
      <form @submit.prevent="saveStock">
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <div
              class="flex items-center justify-between"
              style="
                background: #f8f9fb;
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 12px 14px;
              "
            >
              <div class="flex items-center">
                <div
                  class="flex items-center justify-center mr-3"
                  style="
                    width: 38px;
                    height: 38px;
                    border-radius: 8px;
                    background: #eef2ff;
                  "
                >
                  <feather-icon
                    :icon="isEditMode ? 'Edit2Icon' : 'PlusIcon'"
                    svgClasses="w-5 h-5"
                  />
                </div>

                <div>
                  <h5 class="mb-0">
                    {{ isEditMode ? "Stok Kartı Düzenle" : "Yeni Stok Kartı" }}
                  </h5>
                  <small class="text-muted">
                    Temel bilgiler, birim seti ve çevrim katsayılarını doldurun.
                  </small>
                </div>
              </div>

              <vs-chip v-if="isEditMode" color="warning">
                {{ form.stokKodu }}
              </vs-chip>
            </div>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full lg:w-5/12">
            <div
              style="
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 14px;
                background: #ffffff;
              "
            >
              <div class="flex items-center mb-4">
                <feather-icon
                  icon="InfoIcon"
                  svgClasses="w-4 h-4"
                  class="mr-2"
                />
                <h6 class="mb-0">Temel Bilgiler</h6>
              </div>

              <div class="vx-row mb-4">
                <div class="vx-col mt-2 w-full lg:w-3/12">
                  <span>Stok Kodu</span>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <div class="flex items-start w-full">
                    <vs-input
                      class="w-full"
                      size="medium"
                      v-model="form.stokKodu"
                      :disabled="isEditMode"
                      @blur="onStokKoduBlur"
                    />

                    <div
                      v-if="!isEditMode"
                      class="ml-2"
                      style="position: relative; min-width: 42px"
                    >
                      <vs-button
                        radius
                        color="primary"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-zap"
                        :disabled="isLoading"
                        @click.prevent="toggleKodMenu"
                      />

                      <div
                        v-if="kodMenuVisible"
                        style="
                          position: absolute;
                          right: 0;
                          top: 42px;
                          z-index: 9999;
                          min-width: 150px;
                          background: #ffffff;
                          border: 1px solid #e5e7eb;
                          border-radius: 8px;
                          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
                          overflow: hidden;
                        "
                      >
                        <button
                          type="button"
                          class="w-full flex items-center"
                          style="
                            border: 0;
                            background: #ffffff;
                            padding: 10px 12px;
                            cursor: pointer;
                            text-align: left;
                          "
                          @click="selectSiraliKod"
                        >
                          <feather-icon
                            icon="ListIcon"
                            svgClasses="w-4 h-4"
                            class="mr-2"
                          />
                          <span>Sıralı Kod</span>
                        </button>

                        <button
                          type="button"
                          class="w-full flex items-center"
                          style="
                            border: 0;
                            background: #ffffff;
                            padding: 10px 12px;
                            cursor: pointer;
                            text-align: left;
                          "
                          @click="selectAkilliKod"
                        >
                          <feather-icon
                            icon="CpuIcon"
                            svgClasses="w-4 h-4"
                            class="mr-2"
                          />
                          <span>Akıllı Kod</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="vx-row mb-4">
                <div class="vx-col mt-2 w-full lg:w-3/12">
                  <span>Stok Adı</span>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vs-input
                    class="w-full"
                    size="medium"
                    v-model="form.stokAdi"
                  />
                </div>
              </div>

              <div class="vx-row mb-4">
                <div class="vx-col mt-2 w-full lg:w-3/12">
                  <span>Kart Tipi</span>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="form.selectedKartTipi"
                  >
                    <vs-select-item :value="null" text="Kart tipi seçiniz" />
                    <vs-select-item
                      v-for="(item, index) in kartTipiList"
                      :key="index"
                      :value="item"
                      :text="item.KOD + ' - ' + item.AD"
                    />
                  </vs-select>
                </div>
              </div>

              <div class="vx-row mb-4">
                <div class="vx-col mt-2 w-full lg:w-3/12">
                  <span>KDV %</span>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vs-input
                    class="w-full"
                    size="medium"
                    type="number"
                    v-model="form.kdvOrani"
                    @input="limitKdv"
                  />
                </div>
              </div>

              <div
                v-for="level in 5"
                :key="'ozel-kod-' + level"
                class="vx-row mb-4"
              >
                <div class="vx-col mt-2 w-full lg:w-3/12">
                  <span>Özel Kod {{ level }}</span>
                </div>
                <div class="vx-col w-full lg:w-9/12">
                  <vs-select
                    class="w-full"
                    autocomplete
                    v-model="selectedOzelKodlar[level - 1]"
                  >
                    <vs-select-item :value="null" text="Seçiniz" />
                    <vs-select-item
                      v-for="(item, index) in ozelKodLists[level - 1]"
                      :key="index"
                      :value="item"
                      :text="item.AD"
                    />
                  </vs-select>
                </div>
              </div>

              <div
                v-if="!isEditMode && showAkilliKodGroups"
                class="mt-2"
                style="
                  border: 1px dashed #7367f0;
                  border-radius: 8px;
                  padding: 12px;
                  background: #f7f7ff;
                "
              >
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center">
                    <feather-icon
                      icon="CpuIcon"
                      svgClasses="w-4 h-4"
                      class="mr-2"
                    />
                    <h6 class="mb-0">Akıllı Kod Grupları</h6>
                  </div>
                  <vs-chip color="primary">
                    Birleşim: {{ birlesimKodu || "-" }}
                  </vs-chip>
                </div>

                <div class="vx-row">
                  <div v-for="level in 5" :key="level" class="vx-col w-full">
                    <div class="vx-row mb-3">
                      <div class="vx-col mt-2 w-full lg:w-3/12">
                        <span>{{ level }}. Grup</span>
                      </div>
                      <div class="vx-col w-full lg:w-9/12">
                        <vs-select
                          class="w-full"
                          autocomplete
                          v-model="selectedGroups[level - 1]"
                          :disabled="isGroupDisabled(level)"
                          @input="onGroupChange(level)"
                        >
                          <vs-select-item :value="null" text="Seçiniz" />
                          <vs-select-item
                            v-for="(item, index) in groupLists[level - 1]"
                            :key="index"
                            :value="item"
                            :text="item.KOD + ' - ' + item.AD"
                          />
                        </vs-select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="vx-col w-full lg:w-7/12">
            <div
              style="
                border: 1px solid #e5e7eb;
                border-radius: 8px;
                padding: 14px;
                background: #ffffff;
              "
            >
              <div class="flex items-center mb-4">
                <feather-icon
                  icon="LayersIcon"
                  svgClasses="w-4 h-4"
                  class="mr-2"
                />
                <h6 class="mb-0">Birim Bilgileri</h6>
              </div>

              <div class="vx-row mb-4">
                <div class="vx-col w-full lg:w-12/12">
                  <div class="vx-row">
                    <div class="vx-col mt-2 w-full lg:w-2/12">
                      <span>Birim Seti</span>
                    </div>
                    <div class="vx-col w-full lg:w-10/12">
                      <vs-select
                        class="w-full"
                        autocomplete
                        v-model="form.selectedBirimSeti"
                        @input="onBirimSetiChange"
                      >
                        <vs-select-item
                          :value="null"
                          text="Birim seti seçiniz"
                        />
                        <vs-select-item
                          v-for="(item, index) in birimSetiList"
                          :key="index"
                          :value="item"
                          :text="item.KOD + ' - ' + item.AD"
                        />
                      </vs-select>
                    </div>
                  </div>
                </div>
              </div>

              <div class="vx-row">
                <div class="vx-col w-full lg:w-4/12">
                  <div
                    style="
                      border: 1px solid #e5e7eb;
                      border-radius: 8px;
                      overflow: hidden;
                    "
                  >
                    <div
                      style="
                        padding: 9px 10px;
                        background: #f8f9fb;
                        border-bottom: 1px solid #e5e7eb;
                        font-weight: 600;
                      "
                    >
                      Birimler
                    </div>

                    <div
                      v-if="unitRows.length === 0"
                      style="padding: 14px; color: #6b7280"
                    >
                      Birim seti seçiniz.
                    </div>

                    <div
                      v-for="(item, index) in unitRows"
                      :key="index"
                      class="flex items-center justify-between"
                      :style="getUnitRowStyle(index)"
                      @click="selectUnitRow(index)"
                    >
                      <span>{{ item.KOD }}</span>
                      <small v-if="item.IS_ANA_BIRIM" style="color: #7367f0">
                        Ana
                      </small>
                    </div>
                  </div>
                </div>

                <div class="vx-col w-full lg:w-8/12">
                  <div
                    style="
                      border: 1px solid #e5e7eb;
                      border-radius: 8px;
                      padding: 14px;
                    "
                  >
                    <div v-if="!selectedUnit">
                      <div class="text-muted">
                        Çevrim katsayılarını düzenlemek için soldan birim
                        seçiniz.
                      </div>
                    </div>

                    <div v-else>
                      <div class="vx-row mb-3">
                        <div class="vx-col w-full lg:w-3/12 mt-2">
                          <span>Birim Kodu</span>
                        </div>
                        <div class="vx-col w-full lg:w-3/12">
                          <vs-input
                            class="w-full"
                            size="medium"
                            v-model="selectedUnit.KOD"
                            disabled
                          />
                        </div>

                        <div class="vx-col w-full lg:w-2/12 mt-2">
                          <span>Birim Adı</span>
                        </div>
                        <div class="vx-col w-full lg:w-4/12">
                          <vs-input
                            class="w-full"
                            size="medium"
                            v-model="selectedUnit.AD"
                            disabled
                          />
                        </div>
                      </div>

                      <div class="mb-2" style="font-weight: 600">
                        Çevrim Katsayıları
                      </div>

                      <div class="vx-row mb-4">
                        <div class="vx-col w-full lg:w-4/12">
                          <vs-input
                            class="w-full"
                            size="medium"
                            type="number"
                            v-model="selectedUnit.CONV_FACT1"
                            :disabled="selectedUnit.IS_ANA_BIRIM"
                          />
                        </div>

                        <div class="vx-col w-full lg:w-1/12 mt-2 text-center">
                          =
                        </div>

                        <div class="vx-col w-full lg:w-4/12">
                          <vs-input
                            class="w-full"
                            size="medium"
                            type="number"
                            v-model="selectedUnit.CONV_FACT2"
                            :disabled="selectedUnit.IS_ANA_BIRIM"
                          />
                        </div>

                        <div class="vx-col w-full lg:w-3/12 mt-2">
                          {{ anaBirimKodu }}
                        </div>
                      </div>

                      <div
                        v-if="isSelectedUnitKoli"
                        style="
                          border-top: 1px solid #e5e7eb;
                          padding-top: 14px;
                          margin-top: 8px;
                        "
                      >
                        <div class="mb-3" style="font-weight: 600">
                          Boyutlar
                        </div>

                        <div class="vx-row mb-3">
                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>En</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.EN"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.EN_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in boyutBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>

                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Boy</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.BOY"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.BOY_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in boyutBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>
                        </div>

                        <div class="vx-row mb-3">
                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Yükseklik</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.YUKSEKLIK"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.YUKSEKLIK_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in boyutBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>

                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Alan</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.ALAN"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.ALAN_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in alanBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>
                        </div>

                        <div class="vx-row mb-3">
                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Net Hacim</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.NET_HACIM"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.NET_HACIM_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in hacimBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>

                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Brüt Hacim</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.BRUT_HACIM"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.BRUT_HACIM_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in hacimBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>
                        </div>

                        <div class="vx-row">
                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Net Ağırlık</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.NET_AGIRLIK"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.NET_AGIRLIK_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in agirlikBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>

                          <div class="vx-col w-full lg:w-2/12 mt-2">
                            <span>Brüt Ağırlık</span>
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-input
                              class="w-full"
                              size="medium"
                              type="number"
                              v-model="selectedUnit.BRUT_AGIRLIK"
                            />
                          </div>
                          <div class="vx-col w-full lg:w-2/12">
                            <vs-select
                              class="w-full"
                              v-model="selectedUnit.BRUT_AGIRLIK_BIRIM"
                            >
                              <vs-select-item
                                v-for="(item, index) in agirlikBirimList"
                                :key="index"
                                :value="item"
                                :text="item.KOD"
                              />
                            </vs-select>
                          </div>
                        </div>
                      </div>

                      <div
                        v-else
                        style="
                          border-top: 1px solid #e5e7eb;
                          padding-top: 12px;
                          margin-top: 8px;
                          color: #6b7280;
                        "
                      >
                        Boyut bilgileri sadece KOLI birimi için girilir.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="vx-row mt-4">
          <div class="vx-col w-full">
            <div
              class="flex justify-end items-center"
              style="border-top: 1px solid #e5e7eb; padding-top: 14px"
            >
              <vs-button
                color="danger"
                type="border"
                class="mr-2"
                @click.prevent="closeStockPopup"
              >
                Vazgeç
              </vs-button>

              <vs-button
                :color="isEditMode ? 'warning' : 'success'"
                :disabled="isLoading"
                icon-pack="feather"
                :icon="isEditMode ? 'icon-edit-2' : 'icon-save'"
                @click.prevent="saveStock"
              >
                {{ isEditMode ? "Güncelle" : "Kaydet" }}
              </vs-button>
            </div>
          </div>
        </div>
      </form>
    </vs-popup>
  </div>
</template>

<script>
import CustomStore from "devextreme/data/custom_store";
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxScrolling,
  DxHeaderFilter,
  DxFilterRow,
  DxColumnFixing,
  DxToolbar,
  DxItem,
  DxSearchPanel,
  DxColumnChooser,
  DxExport,
  DxLoadPanel,
  DxGroupPanel,
  DxGrouping,
} from "devextreme-vue/data-grid";

export default {
  name: "LogoStokKartTanimlari",

  components: {
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxPager,
    DxScrolling,
    DxHeaderFilter,
    DxFilterRow,
    DxColumnFixing,
    DxToolbar,
    DxItem,
    DxSearchPanel,
    DxColumnChooser,
    DxExport,
    DxLoadPanel,
    DxGroupPanel,
    DxGrouping,
  },

  data() {
    return {
      pageSizes: [25, 50, 100, 200],
      pageSize: 50,
      isLoading: false,
      isEditMode: false,
      hasStokListLoaded: false,
      kodUretimModu: "",
      showAkilliKodGroups: false,
      selectedEditStock: null,
      selectedDeleteStock: null,
      stockPopupVisible: false,
      kodMenuVisible: false,
      selectedGroups: [null, null, null, null, null],
      groupLists: [[], [], [], [], []],
      birimSetiList: [],
      kartTipiList: [],
      boyutBirimList: [],
      alanBirimList: [],
      hacimBirimList: [],
      agirlikBirimList: [],
      grupKodList: [],
      ozelKodLists: [[], [], [], [], []],
      selectedOzelKodlar: [null, null, null, null, null],
      unitRows: [],
      selectedUnitIndex: -1,
      title: "Ana Grup",
      birlesimKodu: "",
      akilliKodAyirici: "",
      stokDataSource: null,
      stokSearchText: "",
      stokSearchTimer: null,
      form: {
        stokKodu: "",
        stokAdi: "",
        selectedBirimSeti: null,
        kdvOrani: 20,
        selectedKartTipi: null,
      },
    };
  },

  computed: {
    selectedUnit() {
      if (this.selectedUnitIndex < 0) return null;
      return this.unitRows[this.selectedUnitIndex] || null;
    },

    anaBirimKodu() {
      return this.unitRows && this.unitRows[0]
        ? this.unitRows[0].KOD || ""
        : "";
    },

    isSelectedUnitKoli() {
      if (!this.selectedUnit) return false;
      return (
        String(this.selectedUnit.KOD || "")
          .trim()
          .toUpperCase() === "KOLI"
      );
    },
  },

  created() {
    this.createStokDataSource();
    this.loadAkilliKodAyirici();
    this.initialize();
  },

  beforeDestroy() {
    if (this.stokSearchTimer) {
      clearTimeout(this.stokSearchTimer);
    }
  },

  methods: {
    createStokDataSource() {
      const vm = this;

      this.stokDataSource = new CustomStore({
        key: "KOD",
        loadMode: "raw",
        load: async function (loadOptions) {
          if (!vm.hasStokListLoaded) {
            return [];
          }

          try {
            const list = await vm.SelectQueryAsync("LogoStokKartlariGetir", []);

            return Array.isArray(list) ? list : [];
          } catch (error) {
            console.error("Logo stok kartları yüklenirken hata oluştu:", error);
            vm.ToastError("Logo stok kartları yüklenirken hata oluştu.");
            return [];
          }
        },
      });
    },

    async SelectQueryAsync(queryKey, params) {
      const kriterler = { queryKey: queryKey };
      const metinler = Array.isArray(params) ? params : [];

      for (let i = 0; i < metinler.length; i++) {
        kriterler["metin" + (i + 1)] = metinler[i];
      }

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );

      const dataJson =
        response && response.data && response.data.data
          ? response.data.data.dataJson
          : "[]";

      if (!dataJson) return [];
      return JSON.parse(dataJson);
    },

    async RunMakroAsync(macroKey, payload) {
      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(payload || {}),
        MacroKey: macroKey,
      };

      const response0 = await this.$http.post("Com/RunMacroWithAuth", request);
      const rawData = response0 && response0.data ? response0.data.data : null;

      if (typeof rawData === "string") {
        return JSON.parse(rawData);
      }

      return rawData || { result: false, message: "Makro cevabı okunamadı." };
    },

    LoadingStart() {
      this.$vs.loading();
    },

    LoadingEnd() {
      this.$vs.loading.close();
    },

    ToastSuccess(text) {
      this.$vs.notify({
        title: "Başarılı",
        text: text,
        color: "success",
        position: "top-center",
      });
    },

    ToastError(text) {
      this.$vs.notify({
        title: "Hata",
        text: text,
        color: "danger",
        position: "top-center",
      });
    },

    ToastWarning(text) {
      this.$vs.notify({
        title: "Uyarı",
        text: text,
        color: "warning",
        position: "top-center",
      });
    },

    ToastInfo(text) {
      this.$vs.notify({
        title: "Bilgi",
        text: text,
        color: "primary",
        position: "top-center",
      });
    },

    toggleKodMenu() {
      if (this.isEditMode || this.isLoading) return;
      this.kodMenuVisible = !this.kodMenuVisible;
    },

    closeKodMenu() {
      this.kodMenuVisible = false;
    },

    async openNewStockPopup() {
      await this.clearScreen();
      this.kodMenuVisible = false;
      this.stockPopupVisible = true;
    },

    closeStockPopup() {
      this.stockPopupVisible = false;
      this.kodMenuVisible = false;
      this.clearScreen();
    },

    loadAkilliKodAyirici() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((akilliKodAyiriciCevap) => {
          var ayarListesi = akilliKodAyiriciCevap.data.data;

          ayarListesi.forEach((or) => {
            if (or.key == "AkilliKodAyirici") {
              this.akilliKodAyirici = String(or.value || "").trim();
            }
          });
        });

      return;
    },

    buildBirlesimKodu(kodlar) {
      var normalizedKodlar = (kodlar || [])
        .map(function (kod) {
          return String(kod || "").replace(/\s+/g, "");
        })
        .filter(Boolean);

      if (this.akilliKodAyirici && normalizedKodlar.length > 0) {
        return (
          normalizedKodlar.join(this.akilliKodAyirici) + this.akilliKodAyirici
        );
      }

      if (this.akilliKodAyirici) {
        return normalizedKodlar.join(this.akilliKodAyirici);
      }

      return normalizedKodlar.join("");
    },

    async initialize() {
      this.isLoading = true;
      this.LoadingStart();

      try {
        await Promise.all([
          this.loadBirimSetleri(),
          this.loadKartTipleri(),
          this.loadBoyutBirimleri(),
          this.loadAlanBirimleri(),
          this.loadHacimBirimleri(),
          this.loadAgirlikBirimleri(),
          this.loadOzelKodlari(),
          this.loadGroupLevel(1),
        ]);

        this.setDefaultSelections();
        this.form.stokKodu = "";
      } catch (error) {
        console.error("Sayfa yüklenirken hata oluştu:", error);
        this.ToastError("Sayfa yüklenirken hata oluştu.");
      } finally {
        this.isLoading = false;
        this.LoadingEnd();
      }
    },

    setDefaultSelections() {
      this.form.selectedBirimSeti = this.birimSetiList[0] || null;
      this.form.selectedKartTipi = this.kartTipiList[0] || null;
    },

    async loadBirimSetleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiBirimSetleriGetir",
        []
      );
      this.birimSetiList = Array.isArray(list) ? list : [];
    },

    async loadKartTipleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiKartTipiGetir",
        []
      );
      this.kartTipiList = Array.isArray(list) ? list : [];
    },

    async loadBoyutBirimleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiUzunlukBirimleriGetir",
        []
      );
      this.boyutBirimList = Array.isArray(list) ? list : [];
    },

    async loadAlanBirimleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiAlanBirimleriGetir",
        []
      );
      this.alanBirimList = Array.isArray(list) ? list : [];
    },

    async loadHacimBirimleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiHacimBirimleriGetir",
        []
      );
      this.hacimBirimList = Array.isArray(list) ? list : [];
    },

    async loadAgirlikBirimleri() {
      const list = await this.SelectQueryAsync(
        "LogoStokKartiAgirlikBirimleriGetir",
        []
      );
      this.agirlikBirimList = Array.isArray(list) ? list : [];
    },

    async loadOzelKodlari() {
      const levels = ["1", "2", "3", "4", "5"];

      const results = await Promise.all(
        levels.map((level) =>
          this.SelectQueryAsync("LogoStokKartiOzelKodlariGetir", [level, "1"])
        )
      );

      this.ozelKodLists = results.map((list) =>
        Array.isArray(list) ? list : []
      );
    },

    async onBirimSetiChange(showGlobalLoading) {
      if (typeof showGlobalLoading !== "boolean") showGlobalLoading = true;

      this.unitRows = [];
      this.selectedUnitIndex = -1;

      if (!this.form.selectedBirimSeti) return;

      if (showGlobalLoading) {
        this.isLoading = true;
        this.LoadingStart();
      }

      try {
        const list = await this.SelectQueryAsync(
          "LogoBirimSetiBirimleriGetir",
          [this.form.selectedBirimSeti.KOD]
        );

        this.unitRows = (Array.isArray(list) ? list : []).map((item, index) => {
          return this.createUnitRow(item, index);
        });

        if (this.unitRows.length > 0) {
          this.selectedUnitIndex = 0;
        }
      } catch (error) {
        console.error("Birim seti birimleri yüklenirken hata oluştu:", error);
        this.ToastWarning(
          "Birim seti seçildi fakat birim listesi sorgusu henüz hazır değil."
        );
      } finally {
        if (showGlobalLoading) {
          this.isLoading = false;
          this.LoadingEnd();
        }
      }
    },

    createUnitRow(item, index) {
      const isAnaBirim =
        item.IS_ANA_BIRIM !== undefined
          ? Number(item.IS_ANA_BIRIM || 0) === 1
          : Number(index || 0) === 0;

      return {
        KOD: item.KOD || item.UNIT_CODE || "",
        AD: item.AD || item.NAME || "",

        CONV_FACT1: isAnaBirim
          ? 1
          : Number(item.CONV_FACT1 || item.CONVFACT1 || 1),

        CONV_FACT2: isAnaBirim
          ? 1
          : Number(item.CONV_FACT2 || item.CONVFACT2 || 1),

        EN: Number(item.EN || 0),
        EN_BIRIM:
          this.findUnitByKod(this.boyutBirimList, item.EN_BIRIM) ||
          this.boyutBirimList[0] ||
          null,

        BOY: Number(item.BOY || 0),
        BOY_BIRIM:
          this.findUnitByKod(this.boyutBirimList, item.BOY_BIRIM) ||
          this.boyutBirimList[0] ||
          null,

        YUKSEKLIK: Number(item.YUKSEKLIK || 0),
        YUKSEKLIK_BIRIM:
          this.findUnitByKod(this.boyutBirimList, item.YUKSEKLIK_BIRIM) ||
          this.boyutBirimList[0] ||
          null,

        ALAN: Number(item.ALAN || 0),
        ALAN_BIRIM:
          this.findUnitByKod(this.alanBirimList, item.ALAN_BIRIM) ||
          this.alanBirimList[0] ||
          null,

        NET_HACIM: Number(item.NET_HACIM || 0),
        NET_HACIM_BIRIM:
          this.findUnitByKod(this.hacimBirimList, item.NET_HACIM_BIRIM) ||
          this.hacimBirimList[0] ||
          null,

        BRUT_HACIM: Number(item.BRUT_HACIM || 0),
        BRUT_HACIM_BIRIM:
          this.findUnitByKod(this.hacimBirimList, item.BRUT_HACIM_BIRIM) ||
          this.hacimBirimList[0] ||
          null,

        NET_AGIRLIK: Number(item.NET_AGIRLIK || 0),
        NET_AGIRLIK_BIRIM:
          this.findUnitByKod(this.agirlikBirimList, item.NET_AGIRLIK_BIRIM) ||
          this.agirlikBirimList[0] ||
          null,

        BRUT_AGIRLIK: Number(item.BRUT_AGIRLIK || 0),
        BRUT_AGIRLIK_BIRIM:
          this.findUnitByKod(this.agirlikBirimList, item.BRUT_AGIRLIK_BIRIM) ||
          this.agirlikBirimList[0] ||
          null,

        IS_ANA_BIRIM: isAnaBirim,
      };
    },

    findUnitByKod(list, value) {
      return (Array.isArray(list) ? list : []).find(function (item) {
        return (
          String(item.KOD || "").trim() === String(value || "").trim() ||
          String(item.AD || "").trim() === String(value || "").trim()
        );
      });
    },

    parseBirimlerJson(value) {
      const parsed = this.parseMaybeJson(value);
      return Array.isArray(parsed) ? parsed : [];
    },

    setUnitRowsFromStockRow(row) {
      const birimler = this.parseBirimlerJson(row.BIRIMLER_JSON);

      if (!birimler || birimler.length === 0) return false;

      this.unitRows = birimler.map((item, index) => {
        return this.createUnitRow(item, index);
      });

      this.selectedUnitIndex = this.unitRows.length > 0 ? 0 : -1;
      return this.unitRows.length > 0;
    },

    selectUnitRow(index) {
      this.selectedUnitIndex = index;
    },

    getUnitRowStyle(index) {
      const isSelected = index === this.selectedUnitIndex;

      return {
        padding: "10px 12px",
        cursor: "pointer",
        borderBottom: "1px solid #e5e7eb",
        background: isSelected ? "#eef2ff" : "#ffffff",
        fontWeight: isSelected ? "600" : "400",
      };
    },

    async loadGroupLevel(level) {
      let queryKey = "";
      let params = [];

      if (level === 1) {
        queryKey = "TopluStokKartiAcmaSecenekleriGetir1";
        params = ["!600000000"];
      } else {
        const parent = this.selectedGroups[level - 2];

        if (!parent || parent.BITTIMI === "E") {
          this.$set(this.groupLists, level - 1, []);
          return;
        }

        queryKey = "TopluStokKartiAcmaSecenekleriGetir2";
        params = [
          String(parent.EVRAKNO || "") + "-" + String(parent.TRNUM || ""),
        ];
      }

      const list = await this.SelectQueryAsync(queryKey, params);
      this.$set(this.groupLists, level - 1, Array.isArray(list) ? list : []);
    },

    async selectSiraliKod() {
      if (this.isEditMode) return;

      this.kodMenuVisible = false;
      this.kodUretimModu = "sirali";
      this.showAkilliKodGroups = false;
      this.selectedGroups = [null, null, null, null, null];
      this.groupLists = [this.groupLists[0] || [], [], [], [], []];
      this.grupKodList = [];
      this.title = "Ana Grup";
      this.birlesimKodu = "";

      await this.createStokKod();
    },

    async selectAkilliKod() {
      if (this.isEditMode) return;

      this.kodMenuVisible = false;
      this.kodUretimModu = "akilli";
      this.showAkilliKodGroups = true;
      this.form.stokKodu = "";
      this.selectedGroups = [null, null, null, null, null];
      this.groupLists = [this.groupLists[0] || [], [], [], [], []];
      this.grupKodList = [];
      this.title = "Ana Grup";
      this.birlesimKodu = "";

      await this.ensureAkilliKodGroupList();
    },

    async ensureAkilliKodGroupList() {
      if (this.groupLists[0] && this.groupLists[0].length > 0) return;

      this.isLoading = true;
      this.LoadingStart();

      try {
        await this.loadGroupLevel(1);
      } catch (error) {
        console.error(
          "Akıllı kod grup listesi yüklenirken hata oluştu:",
          error
        );
        this.ToastError("Akıllı kod grup listesi yüklenirken hata oluştu.");
      } finally {
        this.isLoading = false;
        this.LoadingEnd();
      }
    },

    async onStokKoduBlur() {
      if (this.isEditMode) return;

      const stokKodu = String(this.form.stokKodu || "").trim();
      if (!stokKodu) return;

      await this.findAndEditStockByCode(stokKodu);
    },

    async findAndEditStockByCode(stokKodu) {
      try {
        const list = await this.SelectQueryAsync("LogoStokKartlariGetir", []);

        const data = Array.isArray(list) ? list : [];

        const found = data.find(function (item) {
          return (
            String(item.KOD || "")
              .trim()
              .toLowerCase() ===
            String(stokKodu || "")
              .trim()
              .toLowerCase()
          );
        });

        if (!found) return;

        this.ToastInfo("Bu stok kodu mevcut. Kayıt düzenleme moduna alındı.");
        await this.editStock(found);
      } catch (error) {
        console.error("Stok kodu kontrol edilirken hata oluştu:", error);
      }
    },

    async onGroupChange(level) {
      this.isLoading = true;
      this.LoadingStart();

      try {
        for (let i = level; i < 5; i++) {
          this.$set(this.selectedGroups, i, null);
          this.$set(this.groupLists, i, []);
        }

        this.updateTitleAndBirlesim();
        this.prepareGrupKodList();

        const selected = this.selectedGroups[level - 1];

        if (selected && selected.BITTIMI !== "E" && level < 5) {
          await this.loadGroupLevel(level + 1);
        }

        if (this.kodUretimModu === "akilli") {
          await this.createStokKod(false);
        }
      } catch (error) {
        console.error("Grup kodu seçimi sırasında hata oluştu:", error);
        this.ToastError("Grup kodu seçimi sırasında hata oluştu.");
      } finally {
        this.isLoading = false;
        this.LoadingEnd();
      }
    },

    isGroupDisabled(level) {
      if (this.isLoading || this.isEditMode) return true;
      if (level === 1) return this.groupLists[0].length === 0;

      const previousSelected = this.selectedGroups[level - 2];
      if (!previousSelected) return true;
      if (previousSelected.BITTIMI === "E") return true;

      return this.groupLists[level - 1].length === 0;
    },

    updateTitleAndBirlesim() {
      const selectedList = this.selectedGroups.filter(Boolean);

      const kodlar = selectedList
        .map(function (x) {
          return x.KOD;
        })
        .filter(Boolean);

      const adlar = selectedList
        .map(function (x) {
          return x.AD;
        })
        .filter(Boolean);

      this.birlesimKodu = this.buildBirlesimKodu(kodlar);
      this.title =
        kodlar.length || adlar.length
          ? kodlar.join(" ") + " - " + adlar.join(" > ")
          : "Ana Grup";
    },

    prepareGrupKodList() {
      this.grupKodList = this.selectedGroups
        .filter(Boolean)
        .map(function (item) {
          return {
            kod: item.KOD || "",
            ad: item.AD || "",
            kodAlanNo: item.GRUPKODU_TABLO_ALAN || "",
            kodEvrakNo: item.GRUPKODU_EVRAKNO || "",
          };
        });
    },

    async createStokKod(showGlobalLoading) {
      if (this.isEditMode) return;
      if (typeof showGlobalLoading !== "boolean") showGlobalLoading = true;

      if (showGlobalLoading) {
        this.isLoading = true;
        this.LoadingStart();
      }

      try {
        const response = await this.RunMakroAsync("TopluStokKartSayac", {
          ADET: 1,
          BIRLESIM: this.birlesimKodu || "",
        });

        if (!response || response.result !== true) {
          this.ToastError(
            (response && response.message) || "Stok kodu oluşturulamadı."
          );
          return;
        }

        const stokKodu = this.extractStokKoduFromSayacResponse(response);

        if (!stokKodu) {
          this.ToastWarning(
            "Stok kodu oluşturuldu fakat cevap içinden kod okunamadı."
          );
          return;
        }

        this.$set(this.form, "stokKodu", stokKodu);
      } catch (error) {
        console.error("Stok kodu oluşturma sırasında hata oluştu:", error);
        this.ToastError("Stok kodu oluşturma sırasında hata oluştu.");
      } finally {
        if (showGlobalLoading) {
          this.isLoading = false;
          this.LoadingEnd();
        }
      }
    },

    extractStokKoduFromSayacResponse(response) {
      const rawData = response ? response.data : null;
      const parsedData = this.parseMaybeJson(rawData);

      if (Array.isArray(parsedData) && parsedData.length > 0) {
        return (
          parsedData[0].kod ||
          parsedData[0].KOD ||
          parsedData[0].Code ||
          parsedData[0].CODE ||
          ""
        );
      }

      if (parsedData && typeof parsedData === "object") {
        return (
          parsedData.kod ||
          parsedData.KOD ||
          parsedData.Code ||
          parsedData.CODE ||
          parsedData.stokKodu ||
          parsedData.STOKKODU ||
          ""
        );
      }

      if (typeof parsedData === "string") {
        return this.extractStokKoduFromLogoText(parsedData);
      }

      return "";
    },

    extractStokKoduFromLogoText(value) {
      const text = String(value || "").trim();

      if (!text) return "";

      const sharpMatch = text.match(/###kod###\s*:\s*###([^#]+)###/i);
      if (sharpMatch && sharpMatch[1]) {
        return sharpMatch[1].trim();
      }

      const jsonLikeMatch = text.match(
        /["']?kod["']?\s*:\s*["']?([^"'\]}\s]+)["']?/i
      );
      if (jsonLikeMatch && jsonLikeMatch[1]) {
        return jsonLikeMatch[1].trim();
      }

      return text;
    },

    parseMaybeJson(value) {
      if (value === null || value === undefined) return null;

      if (typeof value !== "string") return value;

      let text = value.trim();
      if (!text) return null;

      for (let i = 0; i < 3; i++) {
        try {
          const fixedJson = this.fixLogoJson(text);
          const parsed = JSON.parse(fixedJson);

          if (typeof parsed === "string") {
            text = parsed.trim();
            continue;
          }

          return parsed;
        } catch (error) {
          return text;
        }
      }

      return text;
    },

    getKodValue(value) {
      if (value === null || value === undefined) return "";

      if (typeof value === "object") {
        return String(
          value.KOD || value.CODE || value.AD || value.NAME || ""
        ).trim();
      }

      return String(value || "").trim();
    },

    async saveStock() {
      if (!this.validateForm()) return;

      let companyId = 0;
      let period = "";
      try {
        const userData = JSON.parse(localStorage.getItem("UserData") || "{}");
        if (userData.firmSelected) {
          companyId =
            Number(String(userData.firmSelected).split(" - ")[0]) || 0;
        }
        const companies = Array.isArray(userData.companies)
          ? userData.companies
          : [];
        const selectedCompany = companies.find(
          (company) => Number(company.id) === companyId
        );
        if (selectedCompany) {
          period = String(
            selectedCompany.firmaDonem || selectedCompany.FirmaDonem || ""
          ).trim();
        }
      } catch (error) {
        companyId = 0;
        period = "";
      }

      if (!companyId) {
        this.ToastError(
          "Şirket bilgisi bulunamadı. Lütfen tekrar giriş yapın."
        );
        return;
      }

      this.isLoading = true;
      this.LoadingStart();

      try {
        const logicalRef = this.isEditMode
          ? Number(
              (this.selectedEditStock && this.selectedEditStock.LOGICALREF) || 0
            )
          : 0;

        const birimler = (Array.isArray(this.unitRows) ? this.unitRows : [])
          .filter((item) => item && item.KOD)
          .map((item, index) => {
            const birimKodu = String(item.KOD || "").trim();
            const isKoli = birimKodu.toUpperCase() === "KOLI";
            const isAnaBirim =
              item.IS_ANA_BIRIM !== undefined
                ? Boolean(item.IS_ANA_BIRIM)
                : index === 0;

            const toSecim = (value) => {
              if (value === null || value === undefined || value === "")
                return null;

              if (typeof value === "string") {
                const kod = value.trim();
                return kod ? { kod } : null;
              }

              const kod = this.getKodValue(value);
              if (!kod) return null;

              return {
                kod,
                ad: value.AD || value.ad || "",
                logicalRef: Number(value.LOGICALREF || value.logicalRef || 0),
              };
            };

            return {
              kod: birimKodu,
              ad: item.AD || "",
              convFact1: isAnaBirim ? 1 : Number(item.CONV_FACT1 || 1),
              convFact2: isAnaBirim ? 1 : Number(item.CONV_FACT2 || 1),
              en: isKoli ? Number(item.EN || 0) : 0,
              enBirim: isKoli ? toSecim(item.EN_BIRIM) : null,
              boy: isKoli ? Number(item.BOY || 0) : 0,
              boyBirim: isKoli ? toSecim(item.BOY_BIRIM) : null,
              yukseklik: isKoli ? Number(item.YUKSEKLIK || 0) : 0,
              yukseklikBirim: isKoli ? toSecim(item.YUKSEKLIK_BIRIM) : null,
              alan: isKoli ? Number(item.ALAN || 0) : 0,
              alanBirim: isKoli ? toSecim(item.ALAN_BIRIM) : null,
              netHacim: isKoli ? Number(item.NET_HACIM || 0) : 0,
              netHacimBirim: isKoli ? toSecim(item.NET_HACIM_BIRIM) : null,
              brutHacim: isKoli ? Number(item.BRUT_HACIM || 0) : 0,
              brutHacimBirim: isKoli ? toSecim(item.BRUT_HACIM_BIRIM) : null,
              netAgirlik: isKoli ? Number(item.NET_AGIRLIK || 0) : 0,
              netAgirlikBirim: isKoli ? toSecim(item.NET_AGIRLIK_BIRIM) : null,
              brutAgirlik: isKoli ? Number(item.BRUT_AGIRLIK || 0) : 0,
              brutAgirlikBirim: isKoli
                ? toSecim(item.BRUT_AGIRLIK_BIRIM)
                : null,
              isAnaBirim: isAnaBirim,
            };
          });

        const payload = {
          logicalRef,
          kod: String(this.form.stokKodu || "").trim(),
          ad: String(this.form.stokAdi || "").trim(),
          kartTipi: this.form.selectedKartTipi
            ? this.getKodValue(this.form.selectedKartTipi)
            : "",
          kdv: Number(this.form.kdvOrani || 0),
          birimTipi: this.anaBirimKodu,
          birimSeti: this.form.selectedBirimSeti
            ? this.getKodValue(this.form.selectedBirimSeti)
            : "",
          ozelKod1: this.selectedOzelKodlar[0]
            ? this.getKodValue(this.selectedOzelKodlar[0])
            : "",
          ozelKod2: this.selectedOzelKodlar[1]
            ? this.getKodValue(this.selectedOzelKodlar[1])
            : "",
          ozelKod3: this.selectedOzelKodlar[2]
            ? this.getKodValue(this.selectedOzelKodlar[2])
            : "",
          ozelKod4: this.selectedOzelKodlar[3]
            ? this.getKodValue(this.selectedOzelKodlar[3])
            : "",
          ozelKod5: this.selectedOzelKodlar[4]
            ? this.getKodValue(this.selectedOzelKodlar[4])
            : "",
          companyId,
          birimler,
        };

        const response = await this.$http.post(
          "bridge/stokCardDefinition",
          payload
        );

        const data = (response && response.data) || {};
        const isSuccess = data.isSuccess === true || data.IsSuccess === true;

        if (!isSuccess) {
          this.ToastError(
            data.messages ||
              data.Messages ||
              (this.isEditMode
                ? "Stok güncellenemedi."
                : "Stok oluşturulamadı.")
          );
          return;
        }

        this.ToastSuccess(
          this.isEditMode
            ? "Stok kartı başarıyla güncellendi."
            : "Stok kartı başarıyla oluşturuldu."
        );
        this.stockPopupVisible = false;
        await this.clearScreen();

        if (this.hasStokListLoaded) this.refreshGrid(false);
      } catch (error) {
        console.error("Stok kaydetme sırasında hata oluştu:", error);
        this.ToastError("Stok kaydetme sırasında hata oluştu.");
      } finally {
        this.isLoading = false;
        this.LoadingEnd();
      }
    },

    async editStock(row) {
      if (!row) return;
      console.log("Editing stock:", row);
      this.isEditMode = true;
      this.kodUretimModu = "";
      this.kodMenuVisible = false;
      this.showAkilliKodGroups = false;
      this.selectedEditStock = row;
      this.selectedGroups = [null, null, null, null, null];
      this.groupLists = [this.groupLists[0] || [], [], [], [], []];
      this.grupKodList = [];
      this.selectedOzelKodlar = [null, null, null, null, null];
      this.title = "Ana Grup";
      this.birlesimKodu = "";
      this.unitRows = [];
      this.selectedUnitIndex = -1;

      this.form.stokKodu = row.KOD || "";
      this.form.stokAdi = row.AD || "";
      this.form.kdvOrani = Number(row.KDV || 0);

      this.form.selectedKartTipi =
        this.findByKod(this.kartTipiList, row.KARTTIPI) ||
        this.findByKod(this.kartTipiList, row.CARD_TYPE) ||
        this.kartTipiList[0] ||
        null;

      this.form.selectedBirimSeti =
        this.findByKod(this.birimSetiList, row.BIRIMSETI) ||
        this.findByKod(this.birimSetiList, row.UNITSET_CODE) ||
        this.birimSetiList[0] ||
        null;

      await this.loadOzelKodlari();

      this.selectedOzelKodlar = [
        this.resolveOzelKodSelection(
          this.ozelKodLists[0],
          row.GK_1,
          row.GK_1_AD
        ),
        this.resolveOzelKodSelection(
          this.ozelKodLists[1],
          row.GK_2,
          row.GK_2_AD
        ),
        this.resolveOzelKodSelection(
          this.ozelKodLists[2],
          row.GK_3,
          row.GK_3_AD
        ),
        this.resolveOzelKodSelection(
          this.ozelKodLists[3],
          row.GK_4,
          row.GK_4_AD
        ),
        this.resolveOzelKodSelection(
          this.ozelKodLists[4],
          row.GK_5,
          row.GK_5_AD
        ),
      ];

      const unitRowsLoadedFromSql = this.setUnitRowsFromStockRow(row);

      if (!unitRowsLoadedFromSql && this.form.selectedBirimSeti) {
        await this.onBirimSetiChange(false);
      }

      this.stockPopupVisible = true;
    },

    findByKod(list, kod) {
      return (Array.isArray(list) ? list : []).find(function (item) {
        return String(item.KOD || "").trim() === String(kod || "").trim();
      });
    },

    findOzelKod(list, value) {
      const searchValue = String(value || "").trim();
      if (!searchValue) return null;

      return (Array.isArray(list) ? list : []).find(function (item) {
        return (
          String(item.KOD || "").trim() === searchValue ||
          String(item.AD || "").trim() === searchValue ||
          String(item.LOGICALREF || "").trim() === searchValue
        );
      });
    },

    resolveOzelKodSelection(list, kodValue, adValue) {
      const found = this.findOzelKod(list, kodValue);
      if (found) return found;

      const kod = String(kodValue || "").trim();
      if (!kod) return null;

      const ad = String(adValue || "").trim();
      return {
        KOD: kod,
        AD: ad || kod,
      };
    },

    deleteStock(row) {
      if (!row || !row.KOD) {
        this.ToastError("Silinecek stok bulunamadı.");
        return;
      }

      this.selectedDeleteStock = row;

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Stok Silme Onayı",
        text:
          String(row.KOD || "") +
          " nolu stoğu silmek istediğinize emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: this.confirmDeleteStock,
      });
    },

    async confirmDeleteStock() {
      if (!this.selectedDeleteStock || !this.selectedDeleteStock.KOD) {
        this.ToastError("Silinecek stok bulunamadı.");
        return;
      }

      this.isLoading = true;
      this.LoadingStart();

      try {
        const payload = {
          DocNo: this.selectedDeleteStock.KOD || "",
          ModulName: "STOK00",
          Firma: "",
        };

        const response = await this.RunMakroAsync("EvrakSil", payload);

        if (!response || response.result !== true) {
          this.ToastError(
            (response && response.message) ||
              "Stok kartı kullanılmış. Silinemiyor. Lütfen önceki hareketlerinizi silip tekrar deneyiniz."
          );
          return;
        }

        this.ToastSuccess("Stok başarıyla silindi.");

        if (
          this.selectedEditStock &&
          this.selectedEditStock.KOD === this.selectedDeleteStock.KOD
        ) {
          await this.clearScreen();
        }

        this.selectedDeleteStock = null;

        if (this.hasStokListLoaded) this.refreshGrid(false);
      } catch (error) {
        console.error("Stok silme sırasında hata oluştu:", error);
        this.ToastError("Stok silme sırasında hata oluştu.");
      } finally {
        this.isLoading = false;
        this.LoadingEnd();
      }
    },

    async refreshGrid(showGlobalLoading) {
      if (showGlobalLoading === undefined) showGlobalLoading = true;

      if (this.stokSearchTimer) clearTimeout(this.stokSearchTimer);

      const grid =
        this.$refs.stokGrid && this.$refs.stokGrid.instance
          ? this.$refs.stokGrid.instance
          : null;

      if (!grid) return;

      this.hasStokListLoaded = true;

      if (showGlobalLoading) {
        this.isLoading = true;
        this.LoadingStart();
      }

      try {
        grid.pageIndex(0);
        await grid.refresh();
      } finally {
        if (showGlobalLoading) {
          this.isLoading = false;
          this.LoadingEnd();
        }
      }
    },

    validateForm() {
      if (!this.form.stokKodu) {
        this.ToastError("Lütfen stok kodunu giriniz.");
        return false;
      }

      if (!this.form.stokAdi) {
        this.ToastError("Lütfen stok adını giriniz.");
        return false;
      }

      if (!this.form.selectedKartTipi) {
        this.ToastError("Lütfen kart tipi seçiniz.");
        return false;
      }

      if (!this.form.selectedBirimSeti) {
        this.ToastError("Lütfen birim seti seçiniz.");
        return false;
      }

      if (!this.unitRows || this.unitRows.length === 0) {
        this.ToastError("Lütfen birim setine ait birimleri seçiniz.");
        return false;
      }

      if (!this.anaBirimKodu) {
        this.ToastError("Ana birim bulunamadı.");
        return false;
      }

      if (Number(this.form.kdvOrani) < 0 || Number(this.form.kdvOrani) > 100) {
        this.ToastError("KDV oranı 0 ile 100 arasında olmalıdır.");
        return false;
      }

      return true;
    },

    limitKdv() {
      let value = Number(this.form.kdvOrani || 0);

      if (value < 0) value = 0;
      if (value > 100) value = 100;

      this.form.kdvOrani = value;
    },

    async clearScreen() {
      this.isEditMode = false;
      this.kodUretimModu = "";
      this.kodMenuVisible = false;
      this.showAkilliKodGroups = false;
      this.selectedEditStock = null;
      this.selectedDeleteStock = null;
      this.selectedGroups = [null, null, null, null, null];
      this.groupLists = [this.groupLists[0] || [], [], [], [], []];
      this.grupKodList = [];
      this.selectedOzelKodlar = [null, null, null, null, null];
      this.title = "Ana Grup";
      this.birlesimKodu = "";
      this.unitRows = [];
      this.selectedUnitIndex = -1;

      this.form = {
        stokKodu: "",
        stokAdi: "",
        selectedBirimSeti: this.birimSetiList[0] || null,
        kdvOrani: 20,
        selectedKartTipi: this.kartTipiList[0] || null,
      };
    },

    fixLogoJson(value) {
      if (!value) return "[]";
      if (typeof value !== "string") return JSON.stringify(value);

      let text = value.trim();

      if (!text) return "[]";

      text = text.replace(/\r\n/g, "").replace(/\n/g, "");
      text = text.replace(/,\s*]/g, "]").replace(/,\s*}/g, "}");

      return text;
    },
  },
};
</script>
