<template>
  <div class="vx-row" style="display: flex; align-items: stretch">
    <!-- SOL TARAF : FORM -->
    <div class="vx-col w-full lg:w-5/12" style="display: flex">
      <vx-card
        title="Uygunsuzluk Ekle"
        class="w-full"
        style="width: 100%; min-height: 900px"
      >
        <div class="vx-row">
          <!-- Nitelik -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Nitelik <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  class="w-full"
                  autocomplete
                  v-model="form.NITELIK"
                  placeholder="Nitelik Seçiniz"
                >
                  <vs-select-item
                    v-for="(item, index) in NitelikList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>

                <div
                  v-if="showValidation && !form.NITELIK"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Nitelik zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Kategori -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Kategori <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  v-model="form.KATEGORI"
                  class="w-full"
                  autocomplete
                  placeholder="Kategori Seçiniz"
                  @input="KategoriDegisti"
                >
                  <vs-select-item
                    v-for="(item, index) in KategoriList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
                <div
                  v-if="showValidation && !form.KATEGORI"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Kategori zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Alt Kategori -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Alt Kategori <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  v-model="form.ALTKATEGORI"
                  class="w-full"
                  autocomplete
                  placeholder="Alt Kategori Seçiniz"
                >
                  <vs-select-item
                    v-for="(item, index) in AltKategoriList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
                <div
                  v-if="showValidation && !form.ALTKATEGORI"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Alt Kategori zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Firma Adı -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Firma Adı <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <v-select
                  v-model="form.FIRMA"
                  :options="FirmaList"
                  label="AD"
                  :filterable="true"
                  :clearable="true"
                  placeholder="Firma Ara / Seçiniz"
                  @search="firmaAra"
                >
                  <template #option="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                  <template #selected-option="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                </v-select>

                <div
                  v-if="showValidation && !form.FIRMA"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Firma Adı zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Bölüm -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Bölüm <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  v-model="form.BOLUM"
                  class="w-full"
                  autocomplete
                  placeholder="Bölüm Seçiniz"
                >
                  <vs-select-item
                    v-for="(item, index) in BolumList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
                <div
                  v-if="showValidation && !form.BOLUM"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Bölüm zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Sipariş No -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Sipariş No</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  v-model="form.SIPARISNO"
                  class="w-full"
                  placeholder="Sipariş No Giriniz"
                />
              </div>
            </div>
          </div>

          <!-- Sipariş Tarihi -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Sipariş Tarihi</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  v-model="form.SIPARISTARIHI"
                  class="w-full"
                  type="date"
                />
              </div>
            </div>
          </div>

          <!-- Ürün -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Ürün</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <v-select
                  v-model="form.URUN"
                  :options="UrunList"
                  label="AD"
                  :filterable="true"
                  :clearable="true"
                  placeholder="Ürün Ara / Seçiniz"
                  @search="urunAra"
                >
                  <template #option="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                  <template #selected-option="option">
                    <div>{{ option.KOD }} - {{ option.AD }}</div>
                  </template>
                </v-select>
              </div>
            </div>
          </div>

          <!-- Operatör -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Operatör</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  v-model="form.OPERATOR"
                  class="w-full"
                  autocomplete
                  placeholder="Operatör Seçiniz"
                >
                  <vs-select-item
                    v-for="(item, index) in OperatorList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
              </div>
            </div>
          </div>

          <!-- Hatanın Yeri -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Hatanın Yeri <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-select
                  v-model="form.HATANINYERI"
                  class="w-full"
                  autocomplete
                  placeholder="Hata Yeri Seçiniz"
                >
                  <vs-select-item
                    v-for="(item, index) in HataYeriList"
                    :key="index"
                    :value="item"
                    :text="item.AD"
                  />
                </vs-select>
                <div
                  v-if="showValidation && !form.HATANINYERI"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Hatanın Yeri zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Hata Tanımı -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">
                  Hata Tanımı <span style="color: red">*</span>
                </span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  v-model="form.HATATANIMI"
                  class="w-full"
                  placeholder="Hata Tanımı Giriniz"
                />
                <div
                  v-if="showValidation && !form.HATATANIMI"
                  style="color: red; font-size: 12px; margin-top: 4px"
                >
                  Hata Tanımı zorunludur
                </div>
              </div>
            </div>
          </div>

          <!-- Toplam Miktar -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Toplam Miktar</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  v-model.number="form.TOPLAMMIKTAR"
                  class="w-full"
                  type="number"
                  placeholder="Toplam Miktar"
                />
              </div>
            </div>
          </div>

          <!-- Uygunsuz Miktar -->
          <div class="vx-col w-full mb-3">
            <div class="vx-row items-center">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Uygunsuz Miktar</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <vs-input
                  v-model.number="form.UYGUNSUZMIKTAR"
                  class="w-full"
                  type="number"
                  placeholder="Uygunsuz Miktar"
                />
              </div>
            </div>
          </div>

          <!-- RESİM SEÇ -->
          <div class="vx-col w-full mb-4">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-4/12">
                <span style="font-weight: 600">Resimler</span>
              </div>
              <div class="vx-col w-full lg:w-8/12">
                <input
                  ref="fileInput"
                  type="file"
                  accept=".jpg,.jpeg,image/jpeg"
                  multiple
                  style="display: none"
                  @change="resimSecildi"
                />

                <div
                  style="
                    border: 1px dashed #cbd5e1;
                    border-radius: 12px;
                    padding: 14px;
                    background: #fafafa;
                  "
                >
                  <div class="vx-row items-center">
                    <div
                      class="vx-col w-full lg:w-6/12"
                      style="text-align: right"
                    >
                      <vs-button
                        color="primary"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-image"
                        @click="$refs.fileInput.click()"
                      >
                        Dosya Seç
                      </vs-button>
                    </div>
                    <div class="vx-col w-full lg:w-6/12">
                      <div style="font-size: 13px; color: #64748b">
                        En fazla 3 resim seçebilirsiniz
                      </div>
                    </div>
                  </div>

                  <div
                    v-if="selectedImages.length > 0"
                    style="
                      display: flex;
                      flex-direction: row;
                      gap: 12px;
                      margin-top: 14px;
                      overflow-x: auto;
                      padding-bottom: 4px;
                    "
                  >
                    <div
                      v-for="(img, index) in selectedImages"
                      :key="index"
                      style="
                        position: relative;
                        cursor: pointer;
                        flex: 0 0 auto;
                      "
                    >
                      <img
                        :src="img.preview"
                        alt="resim"
                        @click="buyukResimAc(img.preview)"
                        style="
                          width: 170px;
                          height: 125px;
                          object-fit: cover;
                          border-radius: 12px;
                          border: 1px solid #dcdfe6;
                          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                        "
                      />

                      <vs-button
                        danger
                        size="small"
                        type="filled"
                        icon-pack="feather"
                        icon="icon-x"
                        @click.stop="resimSil(index)"
                        style="
                          position: absolute;
                          top: 6px;
                          right: 6px;
                          min-width: 28px;
                          width: 28px;
                          height: 28px;
                          padding: 0;
                          border-radius: 999px;
                        "
                      />
                    </div>
                  </div>

                  <div
                    v-if="selectedImages.length >= 3"
                    style="color: #ff4757; font-size: 12px; margin-top: 8px"
                  >
                    En fazla 3 resim seçebilirsiniz.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Butonlar -->
          <div class="vx-col w-full">
            <div class="vx-row justify-end">
              <vs-button color="primary" @click="kaydet">Kaydet</vs-button>
              <vs-button
                color="danger"
                type="border"
                class="ml-2"
                @click="temizle"
              >
                Temizle
              </vs-button>
            </div>
          </div>
        </div>
      </vx-card>
    </div>

    <!-- SAĞ TARAF : LİSTE -->
    <div class="vx-col w-full lg:w-7/12" style="display: flex">
      <vx-card
        title="Uygunsuzluklarım"
        class="w-full"
        style="width: 100%; min-height: 900px"
      >
        <div class="vx-row mb-3">
          <div
            class="vx-col w-full"
            style="display: flex; justify-content: flex-end"
          >
            <vs-button
              color="primary"
              type="filled"
              icon-pack="feather"
              icon="icon-search"
              @click="UygunsuzlukListele"
            >
              Listele
            </vs-button>
          </div>
        </div>

        <DxDataGrid
          :data-source="UygunsuzlukList"
          :remote-operations="false"
          :allow-column-resizing="true"
          :allow-column-reordering="true"
          :column-min-width="100"
          :row-alternation-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :show-column-headers="true"
          :word-wrap-enabled="true"
          height="780px"
        >
          <DxEditing
            :allow-updating="false"
            :allow-adding="false"
            :allow-deleting="false"
            :allow-editing="false"
            mode="cell"
          />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxFilterBuilderPopup :position="filterBuilderPopupPosition" />
          <DxHeaderFilter :visible="true" />
          <DxColumnFixing :enabled="true" />

          <DxColumn
            data-field="EVRAKNO"
            caption="Evrak No"
            :width="130"
            :allow-editing="false"
          />
          <DxColumn
            data-field="TARIH"
            caption="Tarih"
            :width="100"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SAAT"
            caption="Saat"
            :width="70"
            :allow-editing="false"
          />

          <DxColumn
            data-field="NITELIK_AD"
            caption="Nitelik"
            :allow-editing="false"
          />

          <DxColumn
            data-field="KATEGORI1_AD"
            caption="Kategori"
            :allow-editing="false"
          />

          <DxColumn
            data-field="KATEGORI2_AD"
            caption="Alt Kategori"
            :allow-editing="false"
          />

          <DxColumn
            data-field="CH_AD"
            caption="Cari Ad"
            :allow-editing="false"
          />

          <DxColumn
            data-field="DURUM_ACIKLAMA"
            caption="Durum Açıklama"
            :allow-editing="false"
          />

          <DxColumn caption="İşlemler" :width="100" cell-template="activity" />

          <template #activity="{ data }">
            <div class="vx-row">
              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip text="Detay Görüntüle" style="margin-left: 5px">
                  <vs-button
                    radius
                    size="small"
                    color="primary"
                    @click="DetayGoruntule(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-eye"
                  />
                </vx-tooltip>
              </div>

              <div class="vx-col w-full lg:w-6/12">
                <vx-tooltip text="Sil" style="margin-right: 5px">
                  <vs-button
                    radius
                    size="small"
                    color="danger"
                    @click="EvrakSil(data.data)"
                    type="filled"
                    icon-pack="feather"
                    icon="icon-trash"
                  />
                </vx-tooltip>
              </div>
            </div>
          </template>

          <DxGroupPanel :visible="false" />
          <DxSearchPanel :visible="false" :highlight-case-sensitive="true" />
          <DxGrouping :auto-expand-all="false" />
          <DxPager
            :allowed-page-sizes="pageSizes"
            :show-page-size-selector="true"
          />
          <DxPaging :page-size="100" />
        </DxDataGrid>
      </vx-card>
    </div>

    <!-- DETAY POPUP -->
    <vs-popup title="Uygunsuzluk Detayı" :active.sync="detayPopup">
      <div
        v-if="detayData"
        style="min-width: 1100px; max-width: 95vw; min-height: 700px"
      >
        <div class="vx-row" style="display: flex; align-items: stretch">
          <!-- SOL TARAF -->
          <div class="vx-col w-full lg:w-6/12" style="display: flex">
            <div
              style="
                width: 100%;
                border: 1px solid #e5e7eb;
                border-radius: 12px;
                padding: 16px;
                background: #ffffff;
                min-height: 620px;
                display: flex;
                flex-direction: column;
                gap: 16px;
              "
            >
              <!-- ÜST: EVRAK BİLGİLERİ -->
              <div
                style="
                  border: 1px solid #eef2f7;
                  border-radius: 12px;
                  padding: 16px;
                  background: #fafafa;
                "
              >
                <div
                  style="
                    font-size: 16px;
                    font-weight: 700;
                    margin-bottom: 14px;
                    color: #1e293b;
                  "
                >
                  Evrak Bilgileri
                </div>

                <div class="vx-row">
                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Evrak No</div>
                    <div style="font-weight: 600">
                      {{ detayData.EVRAKNO || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Durum</div>
                    <div style="font-weight: 600">
                      {{ detayData.DURUM_ACIKLAMA || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Tarih</div>
                    <div style="font-weight: 600">
                      {{ detayData.TARIH || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Saat</div>
                    <div style="font-weight: 600">
                      {{ detayData.SAAT || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Nitelik</div>
                    <div style="font-weight: 600">
                      {{ detayData.NITELIK_AD || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Kategori</div>
                    <div style="font-weight: 600">
                      {{ detayData.KATEGORI1_AD || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Alt Kategori
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.KATEGORI2_AD || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Firma</div>
                    <div style="font-weight: 600">
                      {{ detayData.CH_AD || detayData.CH_KODU || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Bölüm</div>
                    <div style="font-weight: 600">
                      {{ detayData.BOLUM_AD || detayData.BOLUM || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Sipariş No
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.SIPARISNO || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Sipariş Tarihi
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.SIPARISTARIH || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Ürün</div>
                    <div style="font-weight: 600">
                      {{ detayData.AD || detayData.KOD || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">Operatör</div>
                    <div style="font-weight: 600">
                      {{ detayData.OPERATOR_AD || detayData.OPERATOR || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Hatanın Yeri
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.HATAYERI_AD || detayData.HATAYERI || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Toplam Miktar
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.MIKTAR1 != null ? detayData.MIKTAR1 : "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full lg:w-6/12 mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Uygunsuz Miktar
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.MIKTAR2 != null ? detayData.MIKTAR2 : "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full mb-3">
                    <div style="font-size: 12px; color: #64748b">
                      Hata Tanımı
                    </div>
                    <div style="font-weight: 600">
                      {{ detayData.HATATANIM || "-" }}
                    </div>
                  </div>

                  <div class="vx-col w-full mb-1">
                    <div style="font-size: 12px; color: #64748b">Cevap</div>
                    <div style="font-weight: 600">
                      {{ detayData.CEVAP || "-" }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- ALT: RESİMLER -->
              <div
                style="
                  border: 1px solid #eef2f7;
                  border-radius: 12px;
                  padding: 16px;
                  background: #fafafa;
                  flex: 1;
                "
              >
                <div
                  style="
                    font-size: 16px;
                    font-weight: 700;
                    margin-bottom: 14px;
                    color: #1e293b;
                  "
                >
                  Resimler
                </div>

                <div
                  v-if="detayResimler.length > 0"
                  style="display: flex; flex-wrap: wrap; gap: 12px"
                >
                  <div
                    v-for="(img, index) in detayResimler"
                    :key="index"
                    style="width: 160px; cursor: pointer"
                  >
                    <img
                      :src="img"
                      alt="uygunsuzluk-resim"
                      @click="buyukResimAc(img)"
                      style="
                        width: 160px;
                        height: 120px;
                        object-fit: cover;
                        border-radius: 12px;
                        border: 1px solid #dcdfe6;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
                      "
                    />
                  </div>
                </div>

                <div
                  v-else
                  style="color: #64748b; font-size: 14px; padding: 12px 0"
                >
                  Kayıtlı resim bulunamadı.
                </div>
              </div>
            </div>
          </div>

          <!-- SAĞ TARAF -->
          <div class="vx-col w-full lg:w-6/12" style="display: flex">
            <div
              style="
                width: 100%;
                border: 1px solid #e5e7eb;
                border-radius: 12px;
                padding: 16px;
                background: #ffffff;
                min-height: 620px;
                display: flex;
                flex-direction: column;
                gap: 16px;
              "
            >
              <!-- ÜST: DETAY / CEVAP LİSTESİ -->
              <div
                style="
                  border: 1px solid #eef2f7;
                  border-radius: 12px;
                  padding: 16px;
                  background: #fafafa;
                  flex: 1;
                  min-height: 380px;
                  overflow-y: auto;
                "
              >
                <div
                  style="
                    font-size: 16px;
                    font-weight: 700;
                    margin-bottom: 14px;
                    color: #1e293b;
                  "
                >
                  Detaylar
                </div>

                <div v-if="detaySatirList.length > 0">
                  <div
                    v-for="(item, index) in detaySatirList"
                    :key="index"
                    style="
                      border: 1px solid #e2e8f0;
                      border-radius: 12px;
                      background: #ffffff;
                      padding: 14px;
                      margin-bottom: 12px;
                    "
                  >
                    <div class="vx-row">
                      <div class="vx-col w-full lg:w-6/12 mb-2">
                        <div style="font-size: 12px; color: #64748b">
                          Cevap Veren
                        </div>
                        <div style="font-weight: 600">
                          {{ item.CEVAPVEREN || "-" }}
                        </div>
                      </div>

                      <div class="vx-col w-full lg:w-6/12 mb-2">
                        <div style="font-size: 12px; color: #64748b">Tarih</div>
                        <div style="font-weight: 600">
                          {{ item.TARIH || "-" }} {{ item.SAAT || "" }}
                        </div>
                      </div>

                      <div class="vx-col w-full lg:w-6/12 mb-2">
                        <div style="font-size: 12px; color: #64748b">Durum</div>
                        <div style="font-weight: 600">
                          {{ durumTextGetir(item.DURUM) }}
                        </div>
                      </div>

                      <div class="vx-col w-full lg:w-6/12 mb-2">
                        <div style="font-size: 12px; color: #64748b">
                          Red Açıklaması
                        </div>
                        <div style="font-weight: 600">
                          {{ item.ACIKLAMA || "-" }}
                        </div>
                      </div>

                      <div class="vx-col w-full">
                        <div style="font-size: 12px; color: #64748b">Cevap</div>
                        <div style="font-weight: 600">
                          {{ item.CEVAP || "-" }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  v-else
                  style="color: #64748b; font-size: 14px; padding: 12px 0"
                >
                  Detay kaydı bulunamadı.
                </div>
              </div>

              <!-- ALT: AKSİYON ALANI -->
              <div
                style="
                  border: 1px solid #eef2f7;
                  border-radius: 12px;
                  padding: 16px;
                  background: #fafafa;
                "
              >
                <div
                  style="
                    font-size: 16px;
                    font-weight: 700;
                    margin-bottom: 14px;
                    color: #1e293b;
                  "
                >
                  İşlem Alanı
                </div>

                <!-- CEVAPLA -->
                <div v-if="CevaplaVisible">
                  <div
                    style="font-size: 12px; color: #64748b; margin-bottom: 6px"
                  >
                    Cevabınız
                  </div>

                  <vs-textarea
                    v-model="cevapMetni"
                    class="w-full"
                    height="120px"
                    placeholder="Cevabınızı yazınız"
                  />

                  <div
                    style="
                      display: flex;
                      justify-content: flex-end;
                      margin-top: 12px;
                    "
                  >
                    <vs-button color="primary" @click="CevapKaydet">
                      Kaydet
                    </vs-button>
                  </div>
                </div>

                <!-- KABUL / RED -->
                <div v-else-if="KabulEtReddetVisible">
                  <div
                    style="font-size: 12px; color: #64748b; margin-bottom: 6px"
                  >
                    Red Açıklaması
                  </div>

                  <vs-textarea
                    v-model="redAciklama"
                    class="w-full"
                    height="120px"
                    placeholder="Reddetmek için açıklama giriniz"
                  />

                  <div
                    style="
                      display: flex;
                      justify-content: flex-end;
                      gap: 10px;
                      margin-top: 12px;
                    "
                  >
                    <vs-button color="success" @click="KabulEt">
                      Kabul Et
                    </vs-button>

                    <vs-button color="danger" @click="Reddet">
                      Reddet
                    </vs-button>
                  </div>
                </div>

                <!-- HİÇBİR YETKİ YOKSA -->
                <div v-else style="color: #64748b">
                  Bu kayıt için işlem yetkiniz bulunmuyor.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- RESİM ÖNİZLEME -->
    <vs-popup
      title="Resim Önizleme"
      :active.sync="imagePreviewPopup"
      style="z-index: 99999 !important"
    >
      <div style="text-align: center">
        <img
          v-if="previewImage"
          :src="previewImage"
          alt="buyuk-resim"
          style="max-width: 100%; max-height: 75vh; border-radius: 12px"
        />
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
  DxSummary,
  DxTotalItem,
  DxKeyboardNavigation,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";
import vSelect from "vue-select";
import DxSelectBox from "devextreme-vue/select-box";
import notify from "devextreme/ui/notify";
import { ConsoleLogger } from "@microsoft/signalr/dist/esm/Utils";

export default {
  props: ["comp"],
  components: {
    DxSelectBox,
    moment,
    vSelect,
    ArrayStore,
    DataSource,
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
    DxSummary,
    DxTotalItem,
    DxKeyboardNavigation,
    vSelect,
  },
  data() {
    return {
      UygunsuzlukList: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      showValidation: false,
      imagePreviewPopup: false,
      previewImage: null,
      detayPopup: false,
      detayData: null,
      userEmail: "",

      cevapMetni: "",
      userFullName: "",
      redAciklama: "",
      CevaplaVisible: false,
      KabulEtReddetVisible: false,
      form: {
        NITELIK: null,
        KATEGORI: null,
        ALTKATEGORI: null,
        FIRMA: null,
        BOLUM: null,
        SIPARISNO: "",
        SIPARISTARIHI: null,
        URUN: null,
        OPERATOR: null,
        HATANINYERI: null,
        HATATANIMI: "",
        TOPLAMMIKTAR: null,
        UYGUNSUZMIKTAR: null,
        SIPARISTARIHI: moment().format("YYYY-MM-DD"),
      },
      detayResimler: [],
      detaySatirList: [],
      dinamoComponentSettings: [],
      NitelikList: [],
      KategoriList: [],
      AltKategoriList: [],
      BolumList: [],
      OperatorList: [],
      HataYeriList: [],
      FirmaList: [],
      UrunList: [],
      selectedImages: [],
      selectedImageFiles: [],
      olusturulmusSatinAlmaSource: [],
      pageSizes: [10, 25, 50, 100],
      filterBuilderPopupPosition: {
        of: window,
        at: "center",
        my: "center",
      },
    };
  },
  created() {
    this.NitelikGetir();
    this.KategoriGetir();
    this.BolumGetir();
    this.HataYeriGetir();
    this.OperatorGetir();
    var user = JSON.parse(localStorage.getItem("UserData"));
    this.userEmail = user.email;
    this.userFullName = user.fullName || user.FullName || "";
    this.ModulAyarlariGetir();
  },
  methods: {
    async firmaAra(search, loading) {
      if (!search || search.length < 3) {
        this.FirmaList = [];
        return;
      }

      loading(true);
      try {
        const kriterler = {
          metin1: search,
          queryKey: "UygunsuzlukFirmaListele",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        this.FirmaList = JSON.parse(response.data.data.dataJson || "[]");
      } catch (error) {
        console.log(error);
      } finally {
        loading(false);
      }
    },

    async urunAra(search, loading) {
      if (!search || search.length < 3) {
        this.UrunList = [];
        return;
      }

      loading(true);
      try {
        const kriterler = {
          metin1: search,
          queryKey: "UygunsuzlukUrunListele",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        this.UrunList = JSON.parse(response.data.data.dataJson || "[]");
      } catch (error) {
        console.log(error);
      } finally {
        loading(false);
      }
    },

    async KategoriDegisti() {
      this.form.ALTKATEGORI = null;
      this.AltKategoriList = [];

      if (!this.form.KATEGORI || !this.form.KATEGORI.KOD) return;

      await this.AltKategoriGetir();
    },

    formValidMi() {
      return (
        this.form.NITELIK &&
        this.form.KATEGORI &&
        this.form.ALTKATEGORI &&
        this.form.FIRMA &&
        this.form.BOLUM &&
        this.form.HATANINYERI &&
        this.form.HATATANIMI
      );
    },

    async kaydet() {
      this.showValidation = true;

      if (!this.formValidMi()) {
        this.$vs.notify({
          title: "Hata",
          text: "Zorunlu alanları doldurunuz",
          color: "danger",
          position: "bottom-right",
        });
        return;
      }
      this.$vs.loading();

      const imageNames = await this.uploadImagesAndGetNames();

      if (imageNames === null) {
        this.$vs.loading.close();
        return;
      }

      const sendModel = {
        EVRAKNO: "",
        DURUM: "10",
        SAAT: moment().format("HH.mm"),
        CH_KODU: this.form.FIRMA ? this.form.FIRMA.KOD : "",
        NITELIKKOD: this.form.NITELIK ? this.form.NITELIK.KOD : "",
        KATEGORI1: this.form.KATEGORI ? this.form.KATEGORI.KOD : "",
        KATEGORI2: this.form.ALTKATEGORI ? this.form.ALTKATEGORI.KOD : "",
        BOLUM: this.form.BOLUM ? this.form.BOLUM.KOD : "",
        SIPARISNO: this.form.SIPARISNO ? this.form.SIPARISNO : "",
        SIPARISTARIH: this.form.SIPARISTARIHI
          ? moment(this.form.SIPARISTARIHI).format("DD/MM/YYYY")
          : "",
        OPERATOR: this.form.OPERATOR ? this.form.OPERATOR.KOD : "",
        HATAYERI: this.form.HATANINYERI ? this.form.HATANINYERI.KOD : "",
        HATATANIM: this.form.HATATANIMI ? this.form.HATATANIMI : "",
        MIKTAR1: this.form.TOPLAMMIKTAR ? this.form.TOPLAMMIKTAR : 0,
        MIKTAR2: this.form.UYGUNSUZMIKTAR ? this.form.UYGUNSUZMIKTAR : 0,
        KOD: this.form.URUN ? this.form.URUN.KOD : "",
        IMAGES: imageNames,
      };

      var jsonconvert = JSON.stringify(sendModel);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "UygunsuzlukOlustur",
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
            this.MailGonder({
              EvrakNo: response.data || "",
              Platform: "Diji",
              Email: (this.form.BOLUM.ExtraStringValue || "").trim(),
              Description:
                "Tarafınıza uygunsuzluk açılmıştır. Lütfen en kısa süre içerisinde cevaplayınız. Aşağıdaki butona tıklayarak açılan form üzerinden uygunsuzluğu görüntüleyebilirsiniz.",
              Subject: "Tarafınıza Uygunsuzluk Açıldı",
              TargetModule: "Uygunsuzluk",
              ExpireDay: 3,
            });

            this.temizle();
            this.UygunsuzlukListele();
            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
            });

            return;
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

    async uploadSingleImage(file) {
      try {
        if (!file) return "";

        const fileName =
          window.crypto && window.crypto.randomUUID
            ? window.crypto.randomUUID()
            : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
                /[xy]/g,
                function (c) {
                  const r = (Math.random() * 16) | 0;
                  const v = c === "x" ? r : (r & 0x3) | 0x8;
                  return v.toString(16);
                }
              );

        const formData = new FormData();
        formData.append("file", file, file.name);
        formData.append("folderPath", "UygunsuzlukGorsel");
        formData.append("fileName", fileName);

        const response = await this.$http.post(
          "v2/image/UploadImageOther",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        let resData = response.data;

        if (typeof resData === "string") {
          try {
            resData = JSON.parse(resData);
          } catch (e) {}
        }

        if (typeof resData === "string") {
          try {
            resData = JSON.parse(resData);
          } catch (e) {}
        }

        if (resData && resData.url) {
          return fileName;
        }

        return "";
      } catch (error) {
        console.error("uploadSingleImage hata:", error);
        return "";
      }
    },

    async uploadImagesAndGetNames() {
      try {
        if (!this.selectedImageFiles || this.selectedImageFiles.length === 0) {
          return "";
        }

        if (this.selectedImageFiles.length > 3) {
          this.$vs.notify({
            title: "Hata",
            text: "En fazla 3 görsel yükleyebilirsiniz.",
            color: "danger",
            position: "top-center",
          });
          return null;
        }

        const imgNameList = [];

        for (const file of this.selectedImageFiles) {
          const uploadedName = await this.uploadSingleImage(file);

          if (uploadedName) {
            imgNameList.push(uploadedName);
          }
        }

        return imgNameList.join(";");
      } catch (error) {
        console.error("uploadImagesAndGetNames hata:", error);
        return null;
      }
    },

    async UygunsuzlukListele() {
      this.UygunsuzlukList = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      const kriterler = {
        metin1: this.userEmail,
        queryKey: "UygunsuzlukListele",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          var satirlar = JSON.parse(response.data.data.dataJson);
          satirlar.forEach((or) => {
            this.UygunsuzlukList.store()
              .insert(or)
              .then(() => this.UygunsuzlukList.reload());
          });
        });
    },

    temizle() {
      this.showValidation = false;
      this.form = {
        NITELIK: null,
        KATEGORI: null,
        ALTKATEGORI: null,
        FIRMA: null,
        BOLUM: null,
        SIPARISNO: "",
        SIPARISTARIHI: moment().format("YYYY-MM-DD"),
        URUN: null,
        OPERATOR: null,
        HATANINYERI: null,
        HATATANIMI: "",
        TOPLAMMIKTAR: null,
        UYGUNSUZMIKTAR: null,
      };
      this.detaySatirList = [];
      this.cevapMetni = "";
      this.redAciklama = "";
      this.CevaplaVisible = false;
      this.KabulEtReddetVisible = false;
      this.AltKategoriList = [];
      this.FirmaList = [];
      this.UrunList = [];
      this.selectedImages.forEach((x) => URL.revokeObjectURL(x.preview));
      this.selectedImages = [];
      this.selectedImageFiles = [];
      this.imagePreviewPopup = false;
      this.previewImage = null;
      this.detayPopup = false;
      this.detayData = null;
      this.detayResimler = [];
    },

    resimSecildi(event) {
      const files = Array.from(event.target.files || []);

      if (!files.length) return;

      const kalanHak = 3 - this.selectedImages.length;
      const eklenecekler = files.slice(0, kalanHak);

      if (files.length > kalanHak) {
        notify("En fazla 3 resim seçebilirsiniz", "warning", 2500);
      }

      eklenecekler.forEach((file) => {
        const preview = URL.createObjectURL(file);
        this.selectedImages.push({
          file,
          preview,
          name: file.name,
        });
        this.selectedImageFiles.push(file);
      });

      event.target.value = null;
    },

    resimSil(index) {
      const img = this.selectedImages[index];
      if (img && img.preview) {
        URL.revokeObjectURL(img.preview);
      }

      this.selectedImages.splice(index, 1);
      this.selectedImageFiles.splice(index, 1);
    },

    buyukResimAc(img) {
      console.log(img);
      this.previewImage = img;
      this.imagePreviewPopup = true;
    },

    async DetayGoruntule(data) {
      this.detayData = data;
      this.cevapMetni = "";
      this.redAciklama = "";
      this.detaySatirList = [];
      this.CevaplaVisible = false;
      this.KabulEtReddetVisible = false;

      const imageBaseUrl =
        data.IMAGEBASEURL && data.IMAGEBASEURL.trim() !== ""
          ? data.IMAGEBASEURL
          : "/UygunsuzlukGorsel/";

      if (data.IMAGES && data.IMAGES.trim() !== "") {
        this.detayResimler = data.IMAGES.split(";")
          .map((x) => x.trim())
          .filter((x) => x !== "")
          .map((name) => {
            let baseUrl = imageBaseUrl;
            if (!baseUrl.endsWith("/")) {
              baseUrl += "/";
            }
            return `${baseUrl}${name}.jpg`;
          });
      } else {
        this.detayResimler = [];
      }

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            metin1: data.EVRAKNO || "",
            queryKey: "UygunsuzlukSatirListele",
          }
        );

        this.detaySatirList = JSON.parse(response.data.data.dataJson || "[]");
      } catch (error) {
        console.log(error);
        this.detaySatirList = [];
      }

      const userMail = (this.userEmail || "").trim().toLowerCase();
      this.CevaplaVisible =
        (data.CEVAP_VERECEKLER || "")
          .toLowerCase()
          .split(";")
          .map((x) => x.trim())
          .filter((x) => x !== "")
          .some((x) => x === userMail) && data.DURUM == "10";

      const compSetting = this.dinamoComponentSettings.find(
        (s) => s.KOD == "!UYGUNSUZLUK01"
      );

      this.KabulEtReddetVisible =
        (compSetting.DataList || []).some(
          (x) => (x.AD || "").trim().toLowerCase() === userMail
        ) && data.DURUM == "20";

      this.detayPopup = true;
    },

    async EvrakSil(data) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `Evrak Sil`,
        text: "Silmek istediğinizden eminmisiniz.",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          var JsonParams = {
            ModulName: "ZU_UYGUN",
            DocNo: data.EVRAKNO,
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
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.loading.close();
                this.EkranTemizle();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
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
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
      await this.UygunsuzlukListele();
    },

    async CevapKaydet() {
      if (!this.detayData || !this.detayData.EVRAKNO) {
        this.$vs.notify({
          title: "Hata",
          text: "Kayıt bilgisi bulunamadı.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (!this.cevapMetni || !this.cevapMetni.trim()) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen cevap giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();

        const sendModel = {
          EVRAKNO: this.detayData.EVRAKNO || "",
          SAAT: moment().format("HH.mm"),
          TARIH: moment().format("DD/MM/YYYY"),
          DURUM: "20",
          ACIKLAMA: "",
          CEVAP: this.cevapMetni,
          CEVAPVEREN: this.userFullName || "",
        };

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(sendModel),
          MacroKey: "UygunsuzlukCevapla",
        };

        const response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          request
        );
        const response = JSON.parse(response0.data.data);

        if (response.result == true) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Cevap kaydedildi.",
            color: "success",
            position: "top-center",
          });

          await this.UygunsuzlukListele();
          this.detayPopup = false;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem başarısız. " + response.message,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "İşlem sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },

    async KabulEt() {
      if (!this.detayData || !this.detayData.EVRAKNO) {
        this.$vs.notify({
          title: "Hata",
          text: "Kayıt bilgisi bulunamadı.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();

        const sendModel = {
          EVRAKNO: this.detayData.EVRAKNO || "",
          SAAT: moment().format("HH.mm"),
          TARIH: moment().format("DD/MM/YYYY"),
          DURUM: "40",
          ACIKLAMA: "",
        };

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(sendModel),
          MacroKey: "UygunsuzlukDegerlendirme",
        };

        const response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          request
        );
        const response = JSON.parse(response0.data.data);

        if (response.result == true) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt kabul edildi.",
            color: "success",
            position: "top-center",
          });
          await this.MailGonder({
            EvrakNo: response.data || "",
            Platform: "Diji",
            Email: this.detayData.BOLUM_EMAIL || "",
            Description: `${
              this.detayData.EVRAKNO || ""
            } Nolu Uygunsuzluk Tamamlandı. Aşağıdaki butona tıklayarak ilgili form üzerinden detayları inceleyebilirsiniz.`,
            Subject: `${
              this.detayData.EVRAKNO || ""
            } Nolu Uygunsuzluk Tamamlandı`,
            TargetModule: "Uygunsuzluk",
            ExpireDay: 3,
          });

          await this.UygunsuzlukListele();
          this.detayPopup = false;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem başarısız. " + response.message,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "İşlem sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },

    async Reddet() {
      if (!this.detayData || !this.detayData.EVRAKNO) {
        this.$vs.notify({
          title: "Hata",
          text: "Kayıt bilgisi bulunamadı.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      if (!this.redAciklama || !this.redAciklama.trim()) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen red açıklaması giriniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();

        const sendModel = {
          EVRAKNO: this.detayData.EVRAKNO || "",
          SAAT: moment().format("HH.mm"),
          TARIH: moment().format("DD/MM/YYYY"),
          DURUM: "30",
          ACIKLAMA: this.redAciklama,
        };

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: JSON.stringify(sendModel),
          MacroKey: "UygunsuzlukDegerlendirme",
        };

        const response0 = await this.$http.post(
          "Com/RunMacroWithAuth",
          request
        );
        const response = JSON.parse(response0.data.data);

        if (response.result == true) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt reddedildi.",
            color: "success",
            position: "top-center",
          });
          await this.MailGonder({
            EvrakNo: response.data || "",
            Platform: "Diji",
            Email: this.detayData.BOLUM_EMAIL || "",
            Description: `${
              this.detayData.EVRAKNO || ""
            } Nolu Uygunsuzluk Cevabı Reddedildi. Aşağıdaki butona tıklayarak ilgili form üzerinden detayları inceleyebilirsiniz.`,
            Subject: `${
              this.detayData.EVRAKNO || ""
            } Nolu Uygunsuzluk Cevabı Reddedildi`,
            TargetModule: "Uygunsuzluk",
            ExpireDay: 3,
          });

          await this.UygunsuzlukListele();
          this.detayPopup = false;
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "İşlem başarısız. " + response.message,
            color: "danger",
            position: "top-center",
          });
        }
      } catch (error) {
        this.$vs.notify({
          title: "Hata",
          text: "İşlem sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      } finally {
        this.$vs.loading.close();
      }
    },

    async NitelikGetir() {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!NITELIK",
        queryKey: "DinamikGrupDataGetir",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.NitelikList = JSON.parse(response.data.data.dataJson || "[]");
    },

    async KategoriGetir() {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!KATEGORI1",
        queryKey: "DinamikGrupDataGetir",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.KategoriList = JSON.parse(response.data.data.dataJson || "[]");
    },

    async AltKategoriGetir() {
      if (!this.form.KATEGORI || !this.form.KATEGORI.KOD) {
        this.AltKategoriList = [];
        return;
      }

      const kriterler = {
        metin1: "GECOUST",
        metin2: "!KATEGORI2",
        metin3: this.form.KATEGORI.KOD || "",
        queryKey: "UyumsuzlukAltKategoriler",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.AltKategoriList = JSON.parse(response.data.data.dataJson || "[]");
    },

    async BolumGetir() {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!BOLUM",
        queryKey: "DinamikGrupDataGetir",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.BolumList = JSON.parse(response.data.data.dataJson || "[]");

      console.log(this.BolumList);
    },

    async HataYeriGetir() {
      const kriterler = {
        metin1: "GECOUST",
        metin2: "!HATAYERI",
        queryKey: "DinamikGrupDataGetir",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.HataYeriList = JSON.parse(response.data.data.dataJson || "[]");
    },

    async OperatorGetir() {
      const kriterler = {
        queryKey: "UygunsuzlukOperatorler",
      };

      const response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        kriterler
      );
      this.OperatorList = JSON.parse(response.data.data.dataJson || "[]");
    },

    durumTextGetir(durum) {
      switch ((durum || "").toString()) {
        case "10":
          return "Cevap Bekleniyor";
        case "20":
          return "Cevap Verildi";
        case "30":
          return "Cevap Tekrar İstenildi";
        case "40":
          return "Cevap Kabul Edildi";
        default:
          return durum || "-";
      }
    },

    async ModulAyarlariGetir() {
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            queryKey: "D7kModulAyarlariGetir",
          }
        );

        const dinamoSettings = JSON.parse(response.data.data.dataJson || "[]");

        if (dinamoSettings.length > 0) {
          for (const item of dinamoSettings) {
            try {
              const responseUsers = await this.$http.post(
                "v1/Dynamic/GetQueryReplaceData",
                {
                  metin1: item.KOD || "",
                  queryKey: "D7K_Comp_Parametre_Kullanicilar",
                }
              );

              item.DataList = JSON.parse(
                responseUsers.data.data.dataJson || "[]"
              );
            } catch (error) {
              item.DataList = [];
            }
          }
        }

        this.dinamoComponentSettings = dinamoSettings;
        console.log(dinamoSettings);
      } catch (error) {
        this.dinamoComponentSettings = [];
      }
    },

    async MailGonder(model) {
      try {
        const response = await this.$http.post("DynamicLink/Create", model, {
          headers: {
            Plat: "Mobile",
          },
        });

        if (!response.data) {
          this.$vs.notify({
            title: "Başarılı",
            text: "Mail gönderildi",
            color: "success",
            position: "top-center",
          });
        }
      } catch (error) {
        console.log("Mail hata:", error);
      }
    },
  },
};
</script>
