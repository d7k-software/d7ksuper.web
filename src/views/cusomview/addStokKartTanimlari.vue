<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12"></div>

      <div class="vx-col w-full lg:w-6/12"></div>

      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          v-if="yeniStokEkleYetkisi == 'HAYIR'"
          style="margin-top: 20px"
          color="dark"
          class="w-full"
          icon-pack="feather"
          icon="icon-plus"
          @click="stokEkle()"
          >Yeni Stok Kart Ekle</vs-button
        >
      </div>

      <div class="vx-col w-full lg:w-2/12" style="float: right !important">
        <vs-button
          style="margin-left: 5px; margin-top: 20px"
          color="success"
          class="w-full"
          icon-pack="feather"
          icon="icon-refresh-ccw"
          @click="Listele()"
          >Listele</vs-button
        >
      </div>
    </div>

    <div class="vx-row mt-3">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          :show-row-lines="true"
          :show-borders="true"
          :column-auto-width="true"
          :word-wrap-enabled="false"
          :selected-row-keys="selectedItemKeys"
          @selection-changed="selectionChanged"
          @context-menu-preparing="onContextMenuPreparing"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          column-resizing-mode="widget"
          :columns="columns"
          @option-changed="onOptionChanged"
          height="67vh"
        >
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxStateStoring
            :enabled="true"
            type="custom"
            storage-key="your-grid-key"
            :customSave="saveLayout"
            :customLoad="loadLayout"
          />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" :context-menu-enabled="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxSortByGroupSummaryInfo summary-item="count" />
          <DxPaging :enabled="true" />
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="AP10"
            :visible="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="AP_DURUM"
            caption="A/P"
            width="90"
            alignment="center"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="ID"
            caption="ID"
            :visible="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            :width="80"
            data-field="PICTURE"
            caption="Resim"
            :allow-editing="false"
            cellTemplate="pictureTemplate"
            :visible="true"
          ></DxColumn>
          <template #pictureTemplate="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full">
                <!-- :src="data.data.PICTURE" -->
                <img
                  class="ml-1"
                  :src="getImageUrl(data.data.PICTURE)"
                  style="max-height: 25px; max-width: 25px"
                  @error="setDefaultIcon"
                  @click="viewImage(data.data.PICTURE)"
                />
              </div>
            </div>
          </template>
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="CODETYPE"
            caption="A/D"
            alignment="left"
            :visible="false"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            width="150px"
            data-field="KOD"
            caption="Stok Kodu"
            alignment="left"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="AD"
            caption="Stok Adı"
            :width="160"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="AD2"
            caption="Stok Adı2"
            :width="160"
            :allow-editing="false"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="REFTEXT01"
            caption="Ing Ad"
            :width="160"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="IUNIT"
            caption="Birim"
            alignment="right"
            data-type="number"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="KARTTIPI"
            caption="Kart Tipi"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="SON_KUL"
            caption="SKT"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="160px"
            data-field="GK_1_AD"
            caption="Grup Kodu 1"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="160px"
            data-field="GK_2_AD"
            caption="Grup Kodu 2"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="160px"
            data-field="GK_3_AD"
            caption="Grup Kodu 3"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="160px"
            data-field="GK_4_AD"
            caption="Grup Kodu 4"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="160px"
            data-field="GK_5_AD"
            caption="Grup Kodu 5"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="KDV"
            caption="KDV Oranı"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="ORT_GUN"
            caption="Ort Gün"
            alignment="left"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="EN"
            caption="En"
            :width="80"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="BOY"
            caption="Boy"
            :width="80"
            :allow-editing="false"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="YUKSEKLIK"
            caption="Yükseklik"
            :width="80"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="HACIM"
            caption="Hacim"
            :width="80"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="AGIRLIK"
            caption="Ağırlık"
            :width="80"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="ADETMIKTAR"
            caption="Adet\Miktar"
            :width="110"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="MASRAFKATSAYI"
            caption="Masraf Dağıtım Katsayısı"
            :width="140"
            :allow-editing="false"
          />

          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="L1"
            caption="L1"
            :width="60"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="L2"
            caption="L2"
            :width="60"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="L3"
            caption="L3"
            :width="60"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="L4"
            caption="L4"
            :width="60"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            data-field="STOK_MIKTAR"
            caption="Stok Mik."
            :width="130"
            format="#,##0.###"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            v-if="!columns || columns.length === 0"
            width="130px"
            caption="İşlemler"
            :fixed="true"
            fixedPosition="right"
            cell-template="stokDetay"
          />

          <template #stokDetay="{ data }">
            <div class="flex items-center justify-center space-x-2">
              <vx-tooltip text="Düzenle">
                <vs-button
                  radius
                  size="small"
                  color="warning"
                  @click="stokDuzenle(data)"
                  type="filled"
                  icon-pack="feather"
                  icon="icon-settings"
                ></vs-button>
              </vx-tooltip>

              <vx-tooltip text="Sil">
                <vs-button
                  radius
                  size="small"
                  color="danger"
                  @click="
                    () => {
                      silStok = data.data;
                      silPopup = true;
                    }
                  "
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

    <!-- popup area -->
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
      fullscreen
      title="Stok Kartı Düzenle"
      :active.sync="popupOpen"
      height="auto"
    >
      <vs-card>
        <div class="vx-row">
          <div class="vx-col w-full sm:w-1/12">
            <vs-select
              class="w-full"
              autocomplete
              label="Durum"
              v-model="stoklar.AP10"
              :options="ap10Options"
            >
              <vs-select-item
                :key="opt.KOD"
                :value="opt.KOD"
                :text="opt.AD"
                v-for="opt in ap10Options"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-1/12">
            <vs-select
              class="w-full"
              :options="codetypelar"
              autocomplete
              label="A/D"
              v-model="stoklar.CODETYPE"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD"
                v-for="(item, index) in codetypelar"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-1/12">
            <vs-select
              class="w-full"
              autocomplete
              label="Birim"
              v-model="stoklar.IUNIT"
              :options="Iunit"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD"
                v-for="(item, index) in Iunit"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-2/12">
            <vs-select
              class="w-full"
              autocomplete
              label="Kart Tipi"
              v-model="stoklar.KARTTIPI"
              :options="cardTypes"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in cardTypes"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-1/12">
            <vs-select
              autocomplete
              class="w-full"
              label="SKT"
              v-model="stoklar.SON_KUL"
            >
              <vs-select-item
                :key="index"
                :value="item.KOD"
                :text="item.KOD + ' - ' + item.AD"
                v-for="(item, index) in sktBilgileri"
              />
            </vs-select>
          </div>
          <div class="vx-col w-full sm:w-1/12">
            <vs-input
              class="w-full"
              label="Ortalama Gün"
              v-model="stoklar.ORT_GUN"
              type="number"
            />
          </div>

          <div class="vx-col w-full sm:w-2/12">
            <vs-button
              color="black"
              class="lg:w-full mt-6"
              icon-pack="feather"
              icon="icon-upload"
              @click="imgSelect()"
              >Resim Yükle
            </vs-button>
          </div>
          <div class="vx-col w-full sm:w-3/12">
            <img
              class="ml-1"
              :src="getImageUrl(stokEkstra.resim)"
              style="max-height: 150px; max-width: 150px"
              @error="setDefaultIcon"
            />
          </div>
        </div>
      </vs-card>
      <vs-card>
        <div class="vx-row mt-3">
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              placeholder="KOD"
              label="Stok Kodu"
              :disabled="stokKoduDisable == true"
              v-model="stoklar.KOD"
            />
          </div>
          <div class="vx-col w-full lg:w-4/12">
            <vs-input class="w-full" label="Stok Adı" v-model="stoklar.AD" />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input class="w-full" label="Stok Adı 2" v-model="stoklar.AD2" />
          </div>
          <div class="vx-col w-full lg:w-3/12">
            <vs-input
              class="w-full"
              label="Ek Açıklama"
              v-model="stoklar.REFTEXT01"
            />
          </div>
        </div>
      </vs-card>
      <!-- grup kodları -->
      <vs-card>
        <div class="vx-row mt-3">
          <!--grup kodu 1 -->
          <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_1</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 1', 'GECOUST', 'STKGK1', grup1ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup1ler"
                  autocomplete
                  class="selectExample"
                  label
                  v-model="grupKOD.GK_1"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in grup1ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>

          <!--grup kodu 2 -->
          <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_2</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 2', 'GECOUST', 'STKGK2', grup2ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup2ler"
                  autocomplete
                  class="selectExample"
                  label
                  v-model="grupKOD.GK_2"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in grup2ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>
          <!-- grup kodu 3 -->
          <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_3</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 3', 'GECOUST', 'STKGK3', grup3ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup3ler"
                  autocomplete
                  class="selectExample"
                  label
                  v-model="grupKOD.GK_3"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in grup3ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>
          <!-- grup kodu 4 -->
          <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_4</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 4', 'GECOUST', 'STKGK4', grup4ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup4ler"
                  autocomplete
                  class="selectExample"
                  label
                  v-model="grupKOD.GK_4"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in grup4ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>

          <!-- grup kodu 5 -->
          <div class="vx-col sm:w-1/5 w-full" style="margin-left: 0px">
            <div class="w-full">
              <span
                style="font-size: 12px; margin-left: 3px"
                class="text-danger"
                >GK_5</span
              >
            </div>
            <div class="w-full">
              <vx-input-group
                class="mb-base"
                prependClasses="border border-solid border-grey border-r-0"
              >
                <template slot="prepend">
                  <div class="prepend-text">
                    <a
                      href="#"
                      @click="
                        popupAc('GRUP KODLARI 5', 'GECOUST', 'STKGK5', grup5ler)
                      "
                      class="flex items-center text-sm"
                    >
                      <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                    </a>
                  </div>
                </template>
                <vs-select
                  :options="grup5ler"
                  autocomplete
                  class="selectExample"
                  label
                  v-model="grupKOD.GK_5"
                  width="100%"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in grup5ler"
                  />
                </vs-select>
              </vx-input-group>
            </div>
          </div>
        </div>
      </vs-card>
      <vs-card>
        <div class="vx-row mt-3">
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="En"
              type="number"
              v-model="stokEkstra.en"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="Boy"
              type="number"
              v-model="stokEkstra.boy"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="Yükseklik"
              type="number"
              v-model="stokEkstra.yukseklik"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="Hacim"
              type="number"
              v-model="stokEkstra.hacim"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="Ağırlık"
              type="number"
              v-model="stokEkstra.agirlik"
              class="w-full"
            />
          </div>
          <div class="vx-col w-full sm:w-1/6">
            <vs-input
              label="Adet\Miktar"
              type="number"
              v-model="stokEkstra.adetMiktar"
              class="w-full"
            />
          </div>
        </div>
      </vs-card>
      <vs-card>
        <div class="vx-row mt-3">
          <div class="vx-col sm:w-1/5">
            <vs-input
              label="Masraf Dağıtım Katsayısı"
              type="number"
              v-model="stokEkstra.masrafDagitim"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/5">
            <vs-input
              label="Güvenlik Stoğu"
              type="number"
              v-model="stokEkstra.guvenlikStogu"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/5">
            <vs-input
              label="Minimum Sipariş Miktarı"
              type="number"
              v-model="stokEkstra.minimumSipMiktari"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/5">
            <vs-input
              label="Ortalama Temin Süresi"
              type="number"
              v-model="stokEkstra.ortTeminSuresi"
              class="w-full"
            />
          </div>
          <div class="vx-col sm:w-1/5">
            <vs-input
              label="Kdv Oranı"
              type="number"
              v-model="stokEkstra.kdv"
              class="w-full"
            />
          </div>
        </div>
      </vs-card>

      <vs-card>
        <div class="vx-row mt-3">
          <div class="vx-col sm:w-2/12">
            <div class="w-full" style="margin-left: 0px">
              <div class="w-full">
                <span
                  style="font-size: 12px; margin-left: 3px"
                  class="text-danger"
                  >Lokasyon 1</span
                >
              </div>
              <div class="w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc('Lokasyon 1', 'GECOUST', 'LOCAT1', l1ler)
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="l1ler"
                    autocomplete
                    class="selectExample"
                    label
                    v-model="stokEkstra.L1"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in l1ler"
                    />
                  </vs-select>
                </vx-input-group>
              </div>
            </div>
          </div>
          <div class="vx-col sm:w-2/12">
            <div class="w-full" style="margin-left: 0px">
              <div class="w-full">
                <span
                  style="font-size: 12px; margin-left: 3px"
                  class="text-danger"
                  >Lokasyon 2</span
                >
              </div>
              <div class="w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc('Lokasyon 2', 'GECOUST', 'LOCAT2', l2ler)
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="l2ler"
                    autocomplete
                    class="selectExample"
                    label
                    v-model="stokEkstra.L2"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in l2ler"
                    />
                  </vs-select>
                </vx-input-group>
              </div>
            </div>
          </div>
          <div class="vx-col sm:w-2/12">
            <div class="w-full" style="margin-left: 0px">
              <div class="w-full">
                <span
                  style="font-size: 12px; margin-left: 3px"
                  class="text-danger"
                  >Lokasyon 3</span
                >
              </div>
              <div class="w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc('Lokasyon 3', 'GECOUST', 'LOCAT3', l3ler)
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="l3ler"
                    autocomplete
                    class="selectExample"
                    label
                    v-model="stokEkstra.L3"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in l3ler"
                    />
                  </vs-select>
                </vx-input-group>
              </div>
            </div>
          </div>
          <div class="vx-col sm:w-2/12">
            <div class="w-full" style="margin-left: 0px">
              <div class="w-full">
                <span
                  style="font-size: 12px; margin-left: 3px"
                  class="text-danger"
                  >Lokasyon 4</span
                >
              </div>
              <div class="w-full">
                <vx-input-group
                  class="mb-base"
                  prependClasses="border border-solid border-grey border-r-0"
                >
                  <template slot="prepend">
                    <div class="prepend-text">
                      <a
                        href="#"
                        @click="
                          popupAc('Lokasyon 4', 'GECOUST', 'LOCAT4', l4ler)
                        "
                        class="flex items-center text-sm"
                      >
                        <feather-icon icon="EditIcon" svgClasses="w-5 h-5" />
                      </a>
                    </div>
                  </template>
                  <vs-select
                    :options="l4ler"
                    autocomplete
                    class="selectExample"
                    label
                    v-model="stokEkstra.L4"
                    width="100%"
                  >
                    <vs-select-item
                      :key="index"
                      :value="item.KOD"
                      :text="item.KOD"
                      v-for="(item, index) in l4ler"
                    />
                  </vs-select>
                </vx-input-group>
              </div>
            </div>
          </div>
        </div>
      </vs-card>

      <div class="vx-row mt-6">
        <div class="vx-col sm:w-3/4"></div>

        <div class="vx-col sm:w-1/4">
          <vs-button
            color="success"
            style="float: right !important"
            icon-pack="feather"
            icon="icon-plus"
            class="lg:w-full mt-6"
            @click="yeniStokekleKaydet()"
            >Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup
      class="holamundo"
      title="Uyarı"
      height="auto"
      :active.sync="silPopup"
    >
      <div class="text" style="margin: 5% !important">
        <p style="text-align: center !important">
          <b>Evrakı Silmek İstediğinize Eminmisiniz ?</b>
        </p>
      </div>

      <div class="vx-row" style="margin: 5% !important">
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            color="success"
            type="border"
            class="w-full"
            @click="stokSil()"
            >Evet</vs-button
          >
        </div>
        <div class="vx-col sm:w-1/2 w-full">
          <vs-button
            class="w-full"
            color="danger"
            type="border"
            @click="closePopup()"
            >Hayır</vs-button
          >
        </div>
      </div>
    </vs-popup>
    <vs-popup
      class="holamundo"
      title="Ürün Resmi"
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
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxHeaderFilter,
  DxFilterPanel,
  DxPager,
  DxPaging,
  DxEditing,
  DxColumnFixing,
  DxStateStoring,
  DxColumnChooser,
  DxSortByGroupSummaryInfo,
} from "devextreme-vue/data-grid";
import DatePicker from "vue2-datepicker";
import "devextreme/dist/css/dx.light.css";
import "vue2-datepicker/index.css";
import notify from "devextreme/ui/notify";
import { DxPopup } from "devextreme-vue/popup";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import GrupPopup from "../grupPopup.vue"; //gruplar için ekleniyor.
import contextMenu from "../ui-elements/MixingMenu";
var emitter = require("tiny-emitter/instance");
export default {
  props: ["url", "comp"],
  mixins: [contextMenu],
  components: {
    DxColumnFixing,
    DxDataGrid,
    DxColumn,
    DxPopup,
    DxExport,
    GrupPopup,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxPager,
    DxPaging,
    DatePicker,
    DxEditing,
    DxStateStoring,
    DxColumnChooser,
    DxSortByGroupSummaryInfo,
  },
  data() {
    return {
      ap10Options: [
        { KOD: "1", AD: "AKTİF" },
        { KOD: "0", AD: "PASİF" },
      ],
      columns: null,
      pageSizes: [10, 20, 40, 50],
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      popupOpen: false,
      silPopup: false,
      stokKart: {},
      /* */
      kriterler1: {},
      option: [],

      sktBilgileri: [],
      /* */
      aktifPopupBaslik: "",
      aktifPopupTablo: "",
      aktifPopupEvrakNo: "",
      aktifPopupVeriler: [],
      aktifPopupAc: false,

      grupKOD: {
        GK_1: "",
        GK_2: "",
        GK_3: "",
        GK_4: "",
        GK_5: "",
      },
      grup1ler: null,
      grup2ler: null,
      grup3ler: null,
      grup4ler: null,
      grup5ler: null,

      l1ler: null,
      l2ler: null,
      l3ler: null,
      l4ler: null,

      stoklar: {
        ID: "",
        CODETYPE: "",
        KOD: "",
        AD: "",
        AD2: "",
        IUNIT: "",
        KARTTIPI: "",
        SON_KUL: 0,
        ORT_GUN: 0,
        REFTEXT01: "",
        AP10: "1",
      },
      silStok: "",
      codetypelar: null,
      Iunit: null,
      cardTypes: null,
      stokKoduDisable: false,
      nerden: "",
      yeniStokEkleYetkisi: "HAYIR",
      stokEkstra: {
        resim: "",
        en: 0,
        boy: 0,
        yukseklik: 0,
        hacim: 0,
        agirlik: 0,
        adetMiktar: 0,
        masrafDagitim: 0,
        guvenlikStogu: 0,
        minimumSipMiktari: 0,
        ortTeminSuresi: 0,
        kdv: 0,
        L1: "",
        L2: "",
        L3: "",
        L4: "",
      },
      selectedItemKeys: [],
      selectionChanged: (data) => {
        this.selectedItemKeys = data.selectedRowKeys;
      },
      Image: "",
      popupImage: false,
    };
  },

  methods: {
    async imgSelect() {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/png, .png, .jpg";

      input.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // PNG mi diye kontrol
        if (
          !(
            file.type === "image/png" ||
            file.type === "image/jpg" ||
            file.name.toLowerCase().endsWith(".png") ||
            file.name.toLowerCase().endsWith(".jpg")
          )
        ) {
          this.$message && this.$message.error
            ? this.$message.error("Sadece PNG veya JPG dosyası seçebilirsiniz.")
            : alert("Sadece PNG veya JPG dosyası seçebilirsiniz.");
          return;
        }

        this.$vs.loading();

        // Klasör ve dosya adı isteğe göre:
        const folderPath = "UrunGorsel"; // ör: "ProductImages"

        // FormData ile API'ye gönder
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folderPath", folderPath);
        formData.append("fileName", this.stoklar.KOD.trim());

        try {
          const response = await this.$http.post(
            "v2/image/UploadImageOther",
            formData,
            {
              headers: { "Content-Type": "multipart/form-data" },
            }
          );

          // Başarılı yanıt
          //console.log("Yükleme başarılı:", response.data);

          this.stokEkstra.resim = response.data.url + "?t=" + Date.now();
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text: "Resim Başarılı Şekilde Güncellendi.",
            color: "success",
            position: "top-center",
          });
        } catch (err) {
          // Hata
          this.$vs.loading.close();
          this.$message && this.$message.error
            ? this.$message.error("Yükleme başarısız!")
            : alert("Yükleme başarısız!");
        }
      };

      input.click();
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
    async load() {
      //   console.log(this.dataSource);
    },
    getImageUrl(imagePath) {
      const timestamp = new Date().getTime(); // Zaman damgası
      return `${imagePath}?t=${timestamp}`;
    },
    setDefaultIcon(event) {
      event.target.src = "https://link.d7ksuper.com/linkal/noimage.png"; // Varsayılan ikon yolu burada
    },
    async viewImage(image) {
      this.popupImage = true;
      this.Image = image;
    },
    async closePopup() {
      this.silPopup = false;
    },
    async Listele() {
      /* GRİD YAPISI TEMİZLENMESİ İÇİN  */
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.$vs.loading();

      this.kriterler1 = {
        queryKey: "StokKartTanimlariListesi",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async (response) => {
          if (response.status == 200) {
            this.$vs.notify({
              color: "success",
              title: "Başarılı",
              text: "İşlem Başarılı",
            });
            // SATİRLARA BASMA İÇİN dataSource
            var satirlar = JSON.parse(response.data.data.dataJson);
            // for (var i = 0; i < satirlar.length; i++) {
            //   this.dataSource
            //     .store()
            //     .insert(satirlar[i])
            //     .then(() => this.dataSource.reload());
            // }
            this.dataSource = new DataSource({
              store: new ArrayStore({
                data: satirlar,
              }),
            });
            this.dataSource.reload();
            this.$vs.loading.close();
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center",
          });
        });
    },
    stokEkle() {
      this.nerden = "EKLE";
      this.popupOpen = true;
      /* stok kodu yeni stok eklerken açılsın diye */
      this.stokKoduDisable = false;
      this.stoklar = {
        CODETYPE: "",
        KOD: "",
        AD: "",
        IUNIT: "",
        KARTTIPI: "",
        SON_KUL: 0,
        ORT_GUN: 0,
        REFTEXT01: "",
        AP10: "1",
      };
      this.grupKOD = { GK_1: "", GK_2: "", GK_3: "", GK_4: "", GK_5: "" };
      this.stokEkstra = {
        en: 0,
        boy: 0,
        yukseklik: 0,
        hacim: 0,
        agirlik: 0,
        adetMiktar: 0,
        masrafDagitim: 0,
        guvenlikStogu: 0,
        minimumSipMiktari: 0,
        ortTeminSuresi: 0,
        L1: "",
        L2: "",
        L3: "",
        L4: "",
        resim: "",
      };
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
        if (kosulu == "STKGK1") {
          this.grup1ler = verileri;
        } else if (kosulu == "STKGK2") {
          this.grup2ler = verileri;
        } else if (kosulu == "STKGK3") {
          this.grup3ler = verileri;
        } else if (kosulu == "STKGK4") {
          this.grup4ler = verileri;
        } else if (kosulu == "STKGK5") {
          this.grup5ler = verileri;
        } else if (kosulu == "LOCAT1") {
          this.l1ler = verileri;
        } else if (kosulu == "LOCAT2") {
          this.l2ler = verileri;
        } else if (kosulu == "LOCAT3") {
          this.l3ler = verileri;
        } else if (kosulu == "LOCAT4") {
          this.l4ler = verileri;
        }
      }
    },
    /* grup1 kodları */
    async getGrupkod1(x) {
      if (this.grup1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK1",
          queryKey: "DinamikGrupDataGetir",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_1 = this.grup1ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.grupKOD.GK_1 = "";
      }
    },
    /* grup2 kodları */
    async getGrupkod2(x) {
      if (this.grup2ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK2",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup2ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_2 = this.grup2ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.grupKOD.GK_2 = "";
      }
    },
    /* grup3 kodları */
    async getGrupkod3(x) {
      if (this.grup2ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK3",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup3ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_3 = this.grup3ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.grupKOD.GK_3 = "";
      }
    },
    /* grup4 kodları */
    async getGrupkod4(x) {
      if (this.grup4ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK4",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup4ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_4 = this.grup4ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.grupKOD.GK_4 = "";
      }
    },
    /* grup5 kodları */
    async getGrupkod5(x) {
      if (this.grup5ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STKGK5",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.grup5ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.grupKOD.GK_5 = this.grup5ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.grupKOD.GK_5 = "";
      }
    },

    async getl1(x) {
      if (this.l1ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT1",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l1ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L1 = this.l1ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.stokEkstra.L1 = "";
      }
    },

    async getl2(x) {
      if (this.l2ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT2",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l2ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L2 = this.l2ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.stokEkstra.L2 = "";
      }
    },

    async getl3(x) {
      if (this.l3ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT3",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l3ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L3 = this.l3ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.stokEkstra.L3 = "";
      }
    },

    async getl4(x) {
      if (this.l4ler == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "LOCAT4",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );
        this.l4ler = JSON.parse(response.data.data.dataJson);
      }
      if (x !== null) {
        this.stokEkstra.L4 = this.l4ler.filter((s) => s.KOD == x)[0].KOD;
      } else {
        this.stokEkstra.L4 = "";
      }
    },

    async getCodetype(deger) {
      if (this.codetypelar == null) {
        this.kriterler1 = {
          metin1: "GECOSST",
          metin2: "|ANADETAY",
          queryKey: "DinamikGrupDataGetir",
        };

        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.codetypelar = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.stoklar.CODETYPE = this.codetypelar.filter(
            (s) => s.KOD == deger
          )[0].KOD;
        } else {
          this.stoklar.CODETYPE = "";
        }
      }
    },
    /* STOK KART TANIMLARI BİRİM GETİR */
    async getIunit(deger) {
      if (this.Iunit == null) {
        this.kriterler1 = {
          metin1: "GECOUST",
          metin2: "STUNIT",
          queryKey: "DinamikGrupDataGetir",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.Iunit = JSON.parse(response.data.data.dataJson);
        }

        if (deger !== null) {
          this.stoklar.IUNIT = this.Iunit.filter((s) => s.KOD == deger)[0].KOD;
        } else {
          this.stoklar.IUNIT = "";
        }
      }
    },
    async yeniStokekleKaydet() {
      /* ekleme işlemleri olmadan önce kontrol */

      if (this.stoklar.CODETYPE == "") {
        notify("A/D Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.KOD == "") {
        notify("Stok Kodu Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.AD == "") {
        notify("Stok Adı Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.IUNIT == "") {
        notify("Birim Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.KARTTIPI == "" || this.stoklar.KARTTIPI == null) {
        notify("Kart Tiği Seçimi Yapmalısınız.!", "error", 2000);
        return;
      }
      if (this.stoklar.SON_KUL == "" || this.stoklar.SON_KUL == null) {
        this.stoklar.SON_KUL = 0;
      }
      if (this.stoklar.ORT_GUN == "" || this.stoklar.ORT_GUN == null) {
        this.stoklar.ORT_GUN = 0;
      }
      if (this.stoklar.REFTEXT01 == "" || this.stoklar.REFTEXT01 == null) {
        this.stoklar.REFTEXT01 = "";
      }

      if (this.stokEkstra.boy == null) {
        notify("Boy Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.en == null) {
        notify("En Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.yukseklik == null) {
        notify("Yükseklik Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.agirlik == null) {
        notify("Ağırlık Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.hacim == null) {
        notify("Hacim Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.adetMiktar == null) {
        notify("Adet Miktar Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.masrafDagitim == null) {
        notify("Masraf Dağıtım katsayı Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.guvenlikStogu == null) {
        notify("Güvenlik Stoğu Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.minimumSipMiktari == null) {
        notify("Masraf Dağıtım katsayı Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.ortTeminSuresi == null) {
        notify("Ortalama Temin Süresi Bilgisi Girmelisiniz.!", "error", 2000);
        return;
      }
      if (this.stokEkstra.kdv == null) {
        notify("KDV Bilgisi Giriniz", "error", 2000);
        return;
      }
      if (this.stokEkstra.ortTeminSuresi == "") {
        this.stokEkstra.ortTeminSuresi = 0;
      }
      if (this.stokEkstra.masrafDagitim == "") {
        this.stokEkstra.masrafDagitim = 0;
      }
      if (this.stokEkstra.minimumSipMiktari == "") {
        this.stokEkstra.minimumSipMiktari = 0;
      }
      if (this.stokEkstra.guvenlikStogu == "") {
        this.stokEkstra.guvenlikStogu = 0;
      }
      //
      if (this.stokEkstra.adetMiktar == "") {
        this.stokEkstra.adetMiktar = 0;
      }
      if (this.stokEkstra.hacim == "") {
        this.stokEkstra.hacim = 0;
      }
      if (this.stokEkstra.agirlik == "") {
        this.stokEkstra.agirlik = 0;
      }
      if (this.stokEkstra.yukseklik == "") {
        this.stokEkstra.yukseklik = 0;
      }
      if (this.stokEkstra.en == "") {
        this.stokEkstra.en = 0;
      }
      if (this.stokEkstra.boy == "") {
        this.stokEkstra.boy = 0;
      }

      this.$vs.loading();

      var jsonmodel = {
        AP10: this.stoklar.AP10,
        CODETYPE: this.stoklar.CODETYPE,
        KOD: this.stoklar.KOD,
        AD: this.stoklar.AD,
        IUNIT: this.stoklar.IUNIT,
        AD2: this.stoklar.AD2,
        KARTTIPI: this.stoklar.KARTTIPI,
        SON_KUL: this.stoklar.SON_KUL,
        ORT_GUN: this.stoklar.ORT_GUN,
        REFTEXT01: this.stoklar.REFTEXT01,
        GK_1: this.grupKOD.GK_1,
        GK_2: this.grupKOD.GK_2,
        GK_3: this.grupKOD.GK_3,
        GK_4: this.grupKOD.GK_4,
        GK_5: this.grupKOD.GK_5,
        YUKSEKLIK: this.stokEkstra.yukseklik,
        HACIM: this.stokEkstra.hacim,
        BOY: this.stokEkstra.boy,
        EN: this.stokEkstra.en,
        AGIRLIK: this.stokEkstra.agirlik,
        BUTTON: this.nerden,
        ADETMIKTAR: this.stokEkstra.adetMiktar,
        MASRAFKATSAYI: this.stokEkstra.masrafDagitim,
        GUVENLIKSTOKU: this.stokEkstra.guvenlikStogu,
        MINIMUMSIPMIKTARI: this.stokEkstra.minimumSipMiktari,
        ORTTEMINSURESI: this.stokEkstra.ortTeminSuresi,
        KDV: this.stokEkstra.kdv,
        L1: this.stokEkstra.L1,
        L2: this.stokEkstra.L2,
        L3: this.stokEkstra.L3,
        L4: this.stokEkstra.L4,
      };

      var jsonconvert = JSON.stringify(jsonmodel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "StokKartOlusturKlasik",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then((response0) => {
          var response = JSON.parse(response0.data.data);
          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center",
            });

            this.popupOpen = false;
            this.$vs.loading.close();

            if (this.nerden == "EKLE") {
              this.dataSource
                .store()
                .insert({
                  AP10: this.stoklar.AP10,
                  AP_DURUM: this.stoklar.AP10 === "1" ? "AKTİF" : "PASİF",
                  CODETYPE: this.stoklar.CODETYPE,
                  KOD: this.stoklar.KOD,
                  AD: this.stoklar.AD,
                  IUNIT: this.stoklar.IUNIT,
                  AD2: this.stoklar.AD2,
                  KARTTIPI: this.stoklar.KARTTIPI,
                  SON_KUL: this.stoklar.SON_KUL,
                  ORT_GUN: this.stoklar.ORT_GUN,
                  REFTEXT01: this.stoklar.REFTEXT01,
                  GK_1: this.grupKOD.GK_1,
                  GK_2: this.grupKOD.GK_2,
                  GK_3: this.grupKOD.GK_3,
                  GK_4: this.grupKOD.GK_4,
                  GK_5: this.grupKOD.GK_5,
                  YUKSEKLIK: this.stokEkstra.yukseklik,
                  HACIM: this.stokEkstra.hacim,
                  BOY: this.stokEkstra.boy,
                  EN: this.stokEkstra.en,
                  AGIRLIK: this.stokEkstra.agirlik,
                  BUTTON: this.nerden,
                  ADETMIKTAR: this.stokEkstra.adetMiktar,
                  MASRAFKATSAYI: this.stokEkstra.masrafDagitim,
                  GUVENLIKSTOKU: this.stokEkstra.guvenlikStogu,
                  MINIMUMSIPMIKTARI: this.stokEkstra.minimumSipMiktari,
                  ORTTEMINSURESI: this.stokEkstra.ortTeminSuresi,
                  L1: this.stokEkstra.L1,
                  L2: this.stokEkstra.L2,
                  L3: this.stokEkstra.L3,
                  L4: this.stokEkstra.L4,
                })
                .then(() => this.dataSource.reload());
            }
            if (this.nerden == "DUZENLE") {
              var satirlar = this.dataSource.store()._array;

              var satir = satirlar.filter((s) => s.ID == this.stoklar.ID);
              if (satir != null) {
                satir[0].AP10 = this.stoklar.AP10;
                satir[0].AP_DURUM =
                  this.stoklar.AP10 === "1" ? "AKTİF" : "PASİF";
                satir[0].CODETYPE = this.stoklar.CODETYPE;
                satir[0].KOD = this.stoklar.KOD;
                satir[0].AD = this.stoklar.AD;
                satir[0].AD2 = this.stoklar.AD2;
                satir[0].KARTTIPI = this.stoklar.KARTTIPI;
                satir[0].SON_KUL = this.stoklar.SON_KUL;
                satir[0].ORT_GUN = this.stoklar.ORT_GUN;
                satir[0].REFTEXT01 = this.stoklar.REFTEXT01;
                satir[0].IUNIT = this.stoklar.IUNIT;
                satir[0].GK_1 = this.grupKOD.GK_1;
                satir[0].GK_2 = this.grupKOD.GK_2;
                satir[0].GK_3 = this.grupKOD.GK_3;
                satir[0].GK_4 = this.grupKOD.GK_4;
                satir[0].GK_5 = this.grupKOD.GK_5;
                satir[0].YUKSEKLIK = this.stokEkstra.yukseklik;
                satir[0].HACIM = this.stokEkstra.hacim;
                satir[0].BOY = this.stokEkstra.boy;
                satir[0].EN = this.stokEkstra.en;
                satir[0].AGIRLIK = this.stokEkstra.agirlik;
                satir[0].ADETMIKTAR = this.stokEkstra.adetMiktar;
                satir[0].GUVENLIKSTOKU = this.stokEkstra.guvenlikStogu;
                satir[0].MASRAFKATSAYI = this.stokEkstra.masrafDagitim;
                satir[0].MINIMUMSIPMIKTARI = this.stokEkstra.minimumSipMiktari;
                satir[0].ORTTEMINSURESI = this.stokEkstra.ortTeminSuresi;
                satir[0].L1 = this.stokEkstra.L1;
                satir[0].L2 = this.stokEkstra.L2;
                satir[0].L3 = this.stokEkstra.L3;
                satir[0].L4 = this.stokEkstra.L4;

                this.dataSource.reload();
              }
            }
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
            });
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });
    },

    /* aksiyon içerisindeki düzenle butonu */
    async stokDuzenle(deger) {
      // console.log(deger);
      this.nerden = "DUZENLE";
      this.stokKoduDisable = true;
      this.stoklar.AP10 =
        deger.data.AP10 || (deger.data.AP_DURUM === "AKTİF" ? "1" : "0");
      this.stoklar.ID = deger.data.ID;
      this.stoklar.KOD = deger.data.KOD;
      this.stoklar.AD = deger.data.AD;
      this.stoklar.AD2 = deger.data.AD2;

      this.stoklar.KARTTIPI = deger.data.KARTTIPI;
      this.stoklar.SON_KUL = deger.data.SON_KUL;
      this.stoklar.ORT_GUN = deger.data.ORT_GUN;
      this.stoklar.REFTEXT01 = deger.data.REFTEXT01;
      this.stoklar.CODETYPE = deger.data.CODETYPE;
      this.stoklar.IUNIT = deger.data.IUNIT;
      this.stokEkstra.adetMiktar = deger.data.ADETMIKTAR;
      this.stokEkstra.yukseklik = deger.data.YUKSEKLIK;
      this.stokEkstra.agirlik = deger.data.AGIRLIK;
      this.stokEkstra.boy = deger.data.BOY;
      this.stokEkstra.hacim = deger.data.HACIM;
      this.stokEkstra.en = deger.data.EN;
      this.stokEkstra.masrafDagitim = deger.data.MASRAFKATSAYI;
      this.stokEkstra.ortTeminSuresi = deger.data.ORTTEMINSURESI;
      this.stokEkstra.guvenlikStogu = deger.data.GUVENLIKSTOKU;
      this.stokEkstra.minimumSipMiktari = deger.data.MINIMUMSIPMIKTARI;
      this.stokEkstra.kdv = deger.data.KDV;
      this.stokEkstra.resim = deger.data.PICTURE;
      // console.log(this.stokEkstra.resim);
      // this.stokEkstra.L1 = deger.data.L1;
      // this.stokEkstra.L2 = deger.data.L2;
      // this.stokEkstra.L3 = deger.data.L3;
      // this.stokEkstra.L4 = deger.data.L4;

      this.getGrupkod1(deger.data.GK_1 !== "" ? deger.data.GK_1 : null);
      this.getGrupkod2(deger.data.GK_2 !== "" ? deger.data.GK_2 : null);
      this.getGrupkod3(deger.data.GK_3 !== "" ? deger.data.GK_3 : null);
      this.getGrupkod4(deger.data.GK_4 !== "" ? deger.data.GK_4 : null);
      this.getGrupkod5(deger.data.GK_5 !== "" ? deger.data.GK_5 : null);
      this.getCodetype(deger.data.CODETYPE !== "" ? deger.data.CODETYPE : null);
      this.getIunit(deger.data.IUNIT !== "" ? deger.data.IUNIT : null);

      this.getl1(deger.data.L1 !== "" ? deger.data.L1 : null);
      this.getl2(deger.data.L2 !== "" ? deger.data.L2 : null);
      this.getl3(deger.data.L3 !== "" ? deger.data.L3 : null);
      this.getl4(deger.data.L4 !== "" ? deger.data.L4 : null);

      this.popupOpen = true;
    },
    async stokSil() {
      var satir = this.silStok;

      var kriterler2 = {
        ModulName: "STOK00",
        DocNo: satir.KOD,
      };

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(kriterler2),
        MacroKey: "EvrakSil",
      };

      this.$vs.loading();
      try {
        var response0 = await this.$http.post("Com/RunMacroWithAuth", request);
        var response = JSON.parse(response0.data.data);
        if (response.result == true) {
          this.$vs.notify({
            color: "success",
            title: "Başarılı",
            text: "Silme başarılı",
          });
          this.silPopup = false;
          this.dataSource.store().remove(satir.ID);
          this.dataSource.reload();
          this.$vs.loading.close();
        } else {
          this.$vs.loading.close();
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: response.message,
            acceptText: "Kapat",
            accept: null,
          });
        }
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: "bir sorun oluştu lütfen tekrar deneyin.!",
          acceptText: "Kapat",
          accept: null,
        });
      }
    },
    /* GEREK OLAYABİLİR */
    async ekranTemizle() {
      this.stoklar = {
        CODETYPE: "",
        AD: "",
        KOD: "",
        IUNIT: "",
        AD2: "",
        KARTTIPI: "",
      };
      this.grupKOD = {
        GK_1: "",
        GK_2: "",
        GK_3: "",
        GK_4: "",
        GK_5: "",
      };
      this.stokEkstra = {
        en: 0,
        boy: 0,
        yukseklik: 0,
        hacim: 0,
        agirlik: 0,
        adetMiktar: 0,
        masrafDagitim: 0,
        guvenlikStogu: 0,
        minimumSipMiktari: 0,
        ortTeminSuresi: 0,
        L1: "",
        L2: "",
        L3: "",
        L4: "",
      };
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
    },
    async stokKartiEklemeButonuYetkisi() {
      var userData = JSON.parse(localStorage.getItem("UserData"));
      var customerIdCode = userData.companies[0].customerId;
      this.$http
        .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
        .then((cevapYetkisi) => {
          var yetkiKontrol = cevapYetkisi.data.data;
          yetkiKontrol.forEach((or) => {
            if (or.key == "YeniStokKartiEkleKapali") {
              if (or.value == "EVET") {
                this.yeniStokEkleYetkisi = "EVET";
              }
            }
          });
        });

      return;
    },
    async kartTipleriniGetir() {
      this.kriterler1 = {
        queryKey: "StokKartiKartTipiGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.cardTypes = JSON.parse(response.data.data.dataJson);
    },
    async getSktBilgileri() {
      this.kriterler1 = {
        queryKey: "SKTBilgileriGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      this.sktBilgileri = JSON.parse(response.data.data.dataJson);
    },
    async saveLayout(state) {
      const json = JSON.stringify(state);
      var user = JSON.parse(localStorage.getItem("UserData"));

      const request = {
        userId: user.id,
        componentKey: this.comp.key,
        settingText: json,
      };

      await this.$http.post("v1/UserSetting/AddSettingByComponent", request);
    },
    async loadLayout() {
      //   console.log("cagri1");
      const response = await this.$http.get(
        `v1/UserSetting/GetSettingByComponentKey?componentKey=${this.comp.key}`
      );
      const json = response.data.data.settingText;
      if (!json) return null;

      const parsedState = JSON.parse(json);
      return parsedState;
    },
  },
  created() {
    this.stokKartiEklemeButonuYetkisi();
    this.kartTipleriniGetir();
    this.getCodetype(null);
    this.getIunit(null);
    this.getGrupkod1(null);
    this.getGrupkod2(null);
    this.getGrupkod3(null);
    this.getGrupkod4(null);
    this.getGrupkod5(null);
    this.getSktBilgileri();
  },
};
</script>
<style scoped></style>
