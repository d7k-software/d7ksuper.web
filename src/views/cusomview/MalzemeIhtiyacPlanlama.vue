<template>
  <vs-tabs v-model="activeTab">
    <vs-tab label="Kriterler">
      <div style="padding-top: 20px">
        <div
          style="
            margin-bottom: 20px;
            padding: 12px;
            border: 1px solid #ececec;
            border-radius: 8px;
          "
        >
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 14px">
            Sipariş Kriterleri
          </div>

          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
              <div style="padding-right: 10px">
                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Evrak No
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisEvrakNoBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisEvrakNoBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Stok Kodu
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisStokKoduBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisStokKoduBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 0">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Cari Kod
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisCariKoduBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisCariKoduBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-4/12">
              <div style="padding-left: 10px; padding-right: 10px">
                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Grup Kodu
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisGrupKoduBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisGrupKoduBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Sipariş Tarihi
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisSiparisTarihiBaslangic"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisSiparisTarihiBitis"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 0">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Teslim Tarihi
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.siparisTeslimTarihiBaslangic"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.siparisTeslimTarihiBitis"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-2/12 mt-8">
              <div style="padding-left: 10px; padding-right: 10px">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-checkbox v-model="form.siparislerSayfasiTemizlensin">
                    Siparişler Sayfası Temizlensin
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-2/12 mt-8">
              <div style="padding-left: 10px">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-button
                    color="primary"
                    type="filled"
                    @click="SiparisListele"
                  >
                    Sipariş Listele
                  </vs-button>

                  <vs-button
                    color="warning"
                    type="border"
                    @click="SiparisKriterTemizle"
                  >
                    Sipariş Kriter Temizle
                  </vs-button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style="
            margin-bottom: 20px;
            padding: 12px;
            border: 1px solid #ececec;
            border-radius: 8px;
          "
        >
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 14px">
            İş Emri Kriterleri
          </div>

          <div class="vx-row">
            <div class="vx-col w-full lg:w-4/12">
              <div style="padding-right: 10px">
                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Üretim Emri No
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriUretimEmriNoBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriUretimEmriNoBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    İş Emri No
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriEvrakNoBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriEvrakNoBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 0">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Sipariş No
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriSiparisNoBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriSiparisNoBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-4/12">
              <div style="padding-left: 10px; padding-right: 10px">
                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Cari Kod
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriCariKoduBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriCariKoduBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 12px">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Ana Ürün Kodu
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriAnaUrunKoduBaslangic"
                          placeholder="Başlangıç"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriAnaUrunKoduBitis"
                          placeholder="Bitiş"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div style="margin-bottom: 0">
                  <div style="margin-bottom: 6px; font-weight: 600">
                    Üretim Emri Tarihi
                  </div>
                  <div class="vx-row">
                    <div class="vx-col w-1/2">
                      <div style="padding-right: 5px">
                        <vs-input
                          v-model="form.isEmriUretimTarihiBaslangic"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                    <div class="vx-col w-1/2">
                      <div style="padding-left: 5px">
                        <vs-input
                          v-model="form.isEmriUretimTarihiBitis"
                          type="date"
                          style="width: 100%"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-2/12 mt-8">
              <div style="padding-left: 10px; padding-right: 10px">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <div>
                    <div style="margin-bottom: 6px; font-weight: 600">
                      Açık / Kapalı
                    </div>

                    <div
                      style="
                        display: flex;
                        align-items: center;
                        gap: 18px;
                        flex-wrap: wrap;
                      "
                    >
                      <vs-radio v-model="form.isEmriDurum" vs-value="A">
                        Açık
                      </vs-radio>

                      <vs-radio v-model="form.isEmriDurum" vs-value="K">
                        Kapalı
                      </vs-radio>

                      <vs-radio v-model="form.isEmriDurum" vs-value="T">
                        Tümü
                      </vs-radio>
                    </div>
                  </div>

                  <vs-checkbox v-model="form.isEmriSayfasiTemizlensin">
                    İş Emri Sayfası Temizlensin
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <div class="vx-col w-full lg:w-2/12 mt-8">
              <div style="padding-left: 10px">
                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-button
                    color="success"
                    type="filled"
                    @click="IsEmriListele"
                  >
                    İş Emri Listele
                  </vs-button>

                  <vs-button
                    color="warning"
                    type="border"
                    @click="IsEmriKriterTemizle"
                  >
                    İş Emri Kriter Temizle
                  </vs-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </vs-tab>

    <vs-tab label="Siparişler">
      <div style="padding: 20px 0">
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <DxDataGrid
              id="siparisGridContainer"
              ref="siparisGrid"
              :selected-row-keys="selectedSiparisKeys"
              :data-source="siparisDataSource"
              :show-borders="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="80"
              :row-alternation-enabled="true"
              :show-row-lines="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :word-wrap-enabled="true"
              height="78vh"
              @selection-changed="onSiparisSelectionChanged"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <DxFilterPanel :visible="true" />
              <DxFilterRow :visible="true" />
              <DxColumnFixing :enabled="true" />
              <DxPaging :enabled="false" />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

              <DxColumn caption="ID" data-field="ID" :visible="false" />
              <DxColumn
                caption="Evrak Ref"
                data-field="EVRAKLOGICALREF"
                :visible="false"
              />
              <DxColumn
                caption="Satır Ref"
                data-field="SATIRLOGICALREF"
                :visible="false"
              />
              <DxColumn
                caption="Açık/Kapalı"
                data-field="ACIKKAPALI"
                data-type="string"
                :width="100"
                alignment="center"
              />
              <DxColumn
                caption="Evrak No"
                data-field="EVRAKNO"
                data-type="string"
                :width="140"
                alignment="center"
                :fixed="true"
              />
              <DxColumn
                caption="Sipariş Tarihi"
                data-field="SIPARISTARIH"
                data-type="date"
                format="dd/MM/yyyy"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Teslim Tarihi"
                data-field="TESLIMTARIHI"
                data-type="date"
                format="dd/MM/yyyy"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Cari Kod"
                data-field="CARIKOD"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Cari Ad"
                data-field="CARIAD"
                data-type="string"
                :min-width="180"
                alignment="left"
              />
              <DxColumn
                caption="Depo Kod"
                data-field="DEPO_KOD"
                data-type="string"
                :width="90"
                alignment="center"
              />
              <DxColumn
                caption="Depo Ad"
                data-field="DEPO_AD"
                data-type="string"
                :width="140"
                alignment="left"
              />
              <DxColumn
                caption="Stok Kodu"
                data-field="KOD"
                data-type="string"
                :width="120"
                alignment="center"
                css-class="ColumnsAutomatic"
              />
              <DxColumn
                caption="Stok Adı"
                data-field="AD"
                data-type="string"
                :min-width="220"
                alignment="left"
                css-class="ColumnsAutomatic"
              />
              <DxColumn
                caption="Grup Kodu"
                data-field="GRUPKODU"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Sipariş Miktarı"
                data-field="SF_MIKTAR"
                format="#,##0.###"
                data-type="number"
                :width="120"
                alignment="right"
              />
              <DxColumn
                caption="Karşılanan Miktar"
                data-field="KP_MIKTAR"
                format="#,##0.###"
                data-type="number"
                :width="130"
                alignment="right"
              />
              <DxColumn
                caption="Kalan Miktar"
                data-field="KALAN_MIKTAR"
                format="#,##0.###"
                data-type="number"
                :width="120"
                alignment="right"
              />
              <DxColumn
                caption="Birim"
                data-field="BIRIM"
                data-type="string"
                :width="80"
                alignment="center"
              />

              <DxSummary>
                <DxTotalItem
                  column="SF_MIKTAR"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="KP_MIKTAR"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="KALAN_MIKTAR"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
              </DxSummary>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-tab>

    <vs-tab label="İş Emirleri">
      <div style="padding: 20px 0">
        <div class="vx-row mt-5">
          <div class="vx-col w-full">
            <DxDataGrid
              id="isEmriGridContainer"
              ref="isEmriGrid"
              :selected-row-keys="selectedIsEmriKeys"
              :data-source="isEmriDataSource"
              :show-borders="true"
              :remote-operations="false"
              column-resizing-mode="widget"
              :column-min-width="80"
              :row-alternation-enabled="true"
              :show-row-lines="true"
              :allow-column-reordering="true"
              :allow-column-resizing="true"
              :word-wrap-enabled="true"
              height="78vh"
              @selection-changed="onIsEmriSelectionChanged"
            >
              <DxEditing
                :allow-updating="false"
                :allow-adding="false"
                :allow-deleting="false"
                mode="cell"
              />
              <DxFilterPanel :visible="true" />
              <DxFilterRow :visible="true" />
              <DxColumnFixing :enabled="true" />
              <DxPaging :enabled="false" />
              <DxSelection mode="multiple" :allowSelectAll="true" :width="40" />

              <DxColumn caption="ID" data-field="ID" :visible="false" />
              <DxColumn
                caption="Açık/Kapalı"
                data-field="ACIKKAPALI"
                data-type="string"
                :width="100"
                alignment="center"
              />
              <DxColumn
                caption="Evrak No"
                data-field="EVRAKNO"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Sipariş No"
                data-field="SIPARIS_NO"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Cari Kod"
                data-field="CARI_KOD"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Cari Unvan"
                data-field="CARI_UNVAN"
                data-type="string"
                :width="180"
                alignment="left"
              />
              <DxColumn
                caption="Üretim Emri No"
                data-field="UE_NO"
                data-type="string"
                :width="140"
                alignment="center"
                :fixed="true"
              />
              <DxColumn
                caption="İş Emri No"
                data-field="ISEMRI_NO"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Üretim Tarihi"
                data-field="UE_TARIH"
                data-type="date"
                format="dd/MM/yyyy"
                :width="130"
                alignment="center"
              />
              <DxColumn
                caption="İş İstasyonu"
                data-field="IS_ISTASYONU"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="İstasyon Adı"
                data-field="IS_ISTASYONU_ADI"
                data-type="string"
                :min-width="180"
                alignment="left"
              />
              <DxColumn
                caption="Ana Ürün Türü"
                data-field="ANA_URUN_TURU"
                data-type="string"
                :width="120"
                alignment="center"
              />
              <DxColumn
                caption="Ana Ürün Kodu"
                data-field="ANA_URUN_KODU"
                data-type="string"
                :width="140"
                alignment="center"
              />
              <DxColumn
                caption="Ana Ürün Açıklama"
                data-field="ANA_URUN_ACIK"
                data-type="string"
                :min-width="220"
                alignment="left"
              />
              <DxColumn
                caption="Planlanan Miktar"
                data-field="UE_PLN_MIKTAR"
                format="#,##0.###"
                data-type="number"
                :width="130"
                alignment="right"
              />
              <DxColumn
                caption="Üretim Miktarı"
                data-field="URETIM_MIKTARI"
                format="#,##0.###"
                data-type="number"
                :width="130"
                alignment="right"
              />
              <DxColumn
                caption="Bakiye Miktar"
                data-field="BAKIYE_MIKTAR"
                format="#,##0.###"
                data-type="number"
                :width="130"
                alignment="right"
              />
              <DxColumn
                caption="Birim"
                data-field="BIRIM"
                data-type="string"
                :width="90"
                alignment="center"
              />

              <DxSummary>
                <DxTotalItem
                  column="UE_PLN_MIKTAR"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="URETIM_MIKTARI"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
                <DxTotalItem
                  column="BAKIYE_MIKTAR"
                  value-format="#,##0.###"
                  summary-type="sum"
                  display-format="{0}"
                  alignment="right"
                />
              </DxSummary>
            </DxDataGrid>
          </div>
        </div>
      </div>
    </vs-tab>

    <vs-tab label="Öneri Kriterleri">
      <div style="padding-top: 20px">
        <div
          style="
            margin-bottom: 20px;
            padding: 12px;
            border: 1px solid #ececec;
            border-radius: 8px;
          "
        >
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 14px">
            Öneri Kriterleri
          </div>

          <div class="vx-row">
            <!-- 2/12 -->
            <div class="vx-col w-full lg:w-2/12">
              <div
                style="
                  min-height: 190px;
                  border: 1px solid #f0f0f0;
                  border-radius: 8px;
                  padding: 14px;
                  margin-right: 4px;
                "
              >
                <div style="font-weight: 600; margin-bottom: 12px">
                  Güvenli Stok
                </div>

                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-checkbox v-model="form.oneriGuvenliStokDikkateAlinsin">
                    Güvenli Stoğu Dikkate Alınacak
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <!-- 3/12 -->
            <div class="vx-col w-full lg:w-3/12">
              <div
                style="
                  min-height: 190px;
                  border: 1px solid #f0f0f0;
                  border-radius: 8px;
                  padding: 14px;
                  margin-left: 4px;
                  margin-right: 4px;
                "
              >
                <div style="font-weight: 600; margin-bottom: 12px">
                  Kaynaklar
                </div>

                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-checkbox
                    v-model="form.oneriSatinalmaTalepleriDikkateAlinsin"
                  >
                    Satın Alma Talepleri Dikkate Alınacak mı
                  </vs-checkbox>

                  <vs-checkbox
                    v-model="form.oneriSatinalmaSiparisleriDikkateAlinsin"
                  >
                    Satın Alma Siparişleri Dikkate Alınacak mı
                  </vs-checkbox>

                  <vs-checkbox
                    v-model="form.oneriIsEmriIhtiyaclariDikkateAlinsin"
                  >
                    İş Emri İhtiyaçlari Dikkate Alınacak mı
                  </vs-checkbox>

                  <vs-checkbox v-model="form.oneriStoklarDikkateAlinsin">
                    Stoklar Dikkate Alınacak mı
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <!-- 3/12 -->
            <div class="vx-col w-full lg:w-3/12">
              <div
                style="
                  min-height: 190px;
                  border: 1px solid #f0f0f0;
                  border-radius: 8px;
                  padding: 14px;
                  margin-left: 4px;
                  margin-right: 4px;
                "
              >
                <div style="font-weight: 600; margin-bottom: 12px">
                  Sipariş Kuralları
                </div>

                <div style="display: flex; flex-direction: column; gap: 10px">
                  <vs-checkbox
                    v-model="form.oneriMinimumSiparisMiktariDikkateAlinsin"
                  >
                    Minimum Sipariş Miktarı Dikkate Alınacak mı
                  </vs-checkbox>

                  <vs-checkbox v-model="form.oneriPartiBuyukluguDikkateAlinsin">
                    Parti Büyüklüğü Dikkate Alınacak mı
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <!-- 2/12 -->
            <div class="vx-col w-full lg:w-2/12">
              <div
                style="
                  min-height: 190px;
                  border: 1px solid #f0f0f0;
                  border-radius: 8px;
                  padding: 14px;
                  margin-left: 4px;
                  margin-right: 4px;
                "
              >
                <div style="font-weight: 600; margin-bottom: 12px">Filtre</div>

                <div style="display: flex; flex-direction: column; gap: 12px">
                  <vs-radio v-model="form.oneriGosterimTipi" vs-value="ozet">
                    Özet
                  </vs-radio>

                  <vs-radio v-model="form.oneriGosterimTipi" vs-value="detay">
                    Detay
                  </vs-radio>

                  <vs-checkbox v-model="form.oneriSadeceIhtiyacVerenler">
                    Sadece İhtiyaç Verenler Gelsin
                  </vs-checkbox>
                </div>
              </div>
            </div>

            <!-- 2/12 -->
            <div class="vx-col w-full lg:w-2/12">
              <div
                style="
                  min-height: 190px;
                  display: flex;
                  flex-direction: column;
                  justify-content: center;
                  padding-left: 8px;
                "
              >
                <vs-button
                  color="success"
                  type="filled"
                  style="min-width: 180px; margin-bottom: 10px"
                  @click="OneriHesapla"
                >
                  Öneri Hesapla
                </vs-button>

                <vs-button
                  color="warning"
                  type="border"
                  style="min-width: 180px"
                  @click="OneriKriterTemizle"
                >
                  Öneri Kriter Temizle
                </vs-button>
              </div>
            </div>
          </div>
        </div>

        <div
          style="padding: 12px; border: 1px solid #ececec; border-radius: 8px"
        >
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 12px;
            "
          >
            <div style="font-weight: 700; font-size: 16px">Öneri Listesi</div>

            <div style="font-size: 12px; color: #666">
              Sipariş seçili kayıt:
              <b>{{ selectedSiparisRows.length }}</b>
              &nbsp; | &nbsp; İş emri seçili kayıt:
              <b>{{ selectedIsEmriRows.length }}</b>
            </div>
          </div>

          <DxDataGrid
            id="oneriGridContainer"
            :data-source="oneriDataSource"
            :show-borders="true"
            :remote-operations="false"
            column-resizing-mode="widget"
            :column-min-width="80"
            :row-alternation-enabled="true"
            :show-row-lines="true"
            @cell-prepared="onOneriCellPrepared"
            :allow-column-reordering="true"
            :allow-column-resizing="true"
            :word-wrap-enabled="true"
            height="55vh"
          >
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              :allow-deleting="false"
              mode="cell"
            />
            <DxFilterPanel :visible="true" />
            <DxFilterRow :visible="true" />
            <DxColumnFixing :enabled="true" />
            <DxPaging :enabled="false" />

            <DxColumn
              caption="Stok Kodu"
              data-field="KOD"
              :fixed="true"
              :width="130"
            />
            <DxColumn
              caption="Stok Adı"
              data-field="AD"
              :fixed="true"
              :min-width="220"
            />
            <DxColumn
              caption="Güvenli Stok"
              data-field="GUVENLISTOK"
              data-type="number"
              format="#,##0.###"
              :width="120"
              alignment="right"
            />
            <DxColumn
              caption="Stok Miktarı"
              data-field="STOK"
              data-type="number"
              format="#,##0.###"
              :width="120"
              alignment="right"
            />

            <!-- 1. AY -->
            <DxColumn
              :caption="ayBasliklari[0]"
              alignment="center"
              css-class="ay-group-blue"
            >
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A01"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A01"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A01"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A01"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A01"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A01"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A01"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A01"
                data-type="number"
                format="#,##0.###"
                :width="110"
                css-class="ay-group-blue"
              />
            </DxColumn>

            <!-- 2. AY -->
            <DxColumn :caption="ayBasliklari[1]" alignment="center">
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A02"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A02"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A02"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A02"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A02"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A02"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A02"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A02"
                data-type="number"
                format="#,##0.###"
                :width="110"
              />
            </DxColumn>

            <!-- 3. AY -->
            <DxColumn
              :caption="ayBasliklari[2]"
              alignment="center"
              css-class="ay-group-blue"
            >
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A03"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A03"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A03"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A03"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A03"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A03"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A03"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A03"
                data-type="number"
                format="#,##0.###"
                :width="110"
                css-class="ay-group-blue"
              />
            </DxColumn>

            <!-- 4. AY -->
            <DxColumn :caption="ayBasliklari[3]" alignment="center">
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A04"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A04"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A04"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A04"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A04"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A04"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A04"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A04"
                data-type="number"
                format="#,##0.###"
                :width="110"
              />
            </DxColumn>

            <!-- 5. AY -->
            <DxColumn
              :caption="ayBasliklari[4]"
              alignment="center"
              css-class="ay-group-blue"
            >
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A05"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A05"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A05"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A05"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A05"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                  css-class="ay-group-blue"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A05"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A05"
                data-type="number"
                format="#,##0.###"
                :width="125"
                css-class="ay-group-blue"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A05"
                data-type="number"
                format="#,##0.###"
                :width="110"
                css-class="ay-group-blue"
              />
            </DxColumn>

            <!-- 6. AY -->
            <DxColumn :caption="ayBasliklari[5]" alignment="center">
              <template v-if="gridGosterimTipi === 'detay'">
                <DxColumn
                  caption="Satış Sip."
                  data-field="SSP_A06"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="MPS İhtiyaç"
                  data-field="MPS_IHT_A06"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Talep"
                  data-field="TLP_A06"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="Sat. Sip."
                  data-field="SAS_A06"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
                <DxColumn
                  caption="İş Emri"
                  data-field="IEM_A06"
                  data-type="number"
                  format="#,##0.###"
                  :width="110"
                />
              </template>
              <DxColumn
                caption="İhtiyaç Miktar"
                data-field="IHTIYAC_A06"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Mevcut Miktar"
                data-field="MEVCUT_A06"
                data-type="number"
                format="#,##0.###"
                :width="125"
              />
              <DxColumn
                caption="Kalan"
                data-field="KALAN_A06"
                data-type="number"
                format="#,##0.###"
                :width="110"
              />
            </DxColumn>

            <DxColumn caption="Genel Toplamlar" alignment="center">
              <DxColumn
                caption="Toplam İhtiyaç"
                data-field="TOPLAM_IHTIYAC"
                data-type="number"
                format="#,##0.###"
                :width="135"
                alignment="right"
              />
              <DxColumn
                caption="Toplam Mevcut"
                data-field="TOPLAM_MEVCUT"
                data-type="number"
                format="#,##0.###"
                :width="135"
                alignment="right"
              />
              <DxColumn
                caption="Toplam Kalan"
                data-field="TOPLAM_KALAN"
                data-type="number"
                format="#,##0.###"
                :width="135"
                alignment="right"
              />
            </DxColumn>

            <DxSummary>
              <DxTotalItem
                column="GUVENLISTOK"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="STOK"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="TOPLAM_IHTIYAC"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="TOPLAM_MEVCUT"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
              <DxTotalItem
                column="TOPLAM_KALAN"
                value-format="#,##0.###"
                summary-type="sum"
                display-format="{0}"
                alignment="right"
              />
            </DxSummary>
          </DxDataGrid>
        </div>
      </div>
    </vs-tab>
  </vs-tabs>
</template>

<script>
import {
  DxDataGrid,
  DxSummary,
  DxTotalItem,
  DxSelection,
  DxFilterRow,
  DxColumnFixing,
  DxFilterPanel,
  DxPaging,
  DxEditing,
  DxColumn,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";
import "moment/locale/tr";

export default {
  components: {
    DxDataGrid,
    DxSummary,
    DxTotalItem,
    DxSelection,
    DxFilterRow,
    DxColumnFixing,
    DxFilterPanel,
    DxPaging,
    DxEditing,
    DxColumn,
  },

  computed: {
    ayBasliklari() {
      moment.locale("tr");

      const bugun = moment();
      const liste = [];

      for (let i = 0; i < 6; i++) {
        let baslangic;
        let bitis;

        if (i === 0) {
          baslangic = moment(bugun).startOf("day");
          bitis = moment(bugun).endOf("month");
        } else {
          baslangic = moment(bugun).startOf("month").add(i, "month");
          bitis = moment(baslangic).endOf("month");
        }

        const ayAdi = baslangic.format("MMMM").toLocaleUpperCase("tr-TR");

        liste.push(
          `${baslangic.format("DD.MM.YYYY")} - ${bitis.format(
            "DD.MM.YYYY"
          )} ${ayAdi}`
        );
      }

      return liste;
    },
  },

  data() {
    return {
      activeTab: 0,
      selectedSiparisRows: [],
      selectedIsEmriRows: [],
      selectedSiparisKeys: [],
      selectedIsEmriKeys: [],

      siparisDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),

      isEmriDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),

      oneriDataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      }),

      form: {
        siparisEvrakNoBaslangic: "",
        siparisEvrakNoBitis: "",
        siparisStokKoduBaslangic: "",
        siparisStokKoduBitis: "",
        siparisCariKoduBaslangic: "",
        siparisCariKoduBitis: "",
        siparisGrupKoduBaslangic: "",
        siparisGrupKoduBitis: "",
        siparisSiparisTarihiBaslangic: "",
        siparisSiparisTarihiBitis: "",
        siparisTeslimTarihiBaslangic: "",
        siparisTeslimTarihiBitis: "",
        siparislerSayfasiTemizlensin: false,

        isEmriDurum: "A",
        isEmriEvrakNoBaslangic: "",
        isEmriEvrakNoBitis: "",
        isEmriUretimEmriNoBaslangic: "",
        isEmriUretimEmriNoBitis: "",
        isEmriSiparisNoBaslangic: "",
        isEmriSiparisNoBitis: "",
        isEmriCariKoduBaslangic: "",
        isEmriCariKoduBitis: "",
        isEmriAnaUrunKoduBaslangic: "",
        isEmriAnaUrunKoduBitis: "",
        isEmriUretimTarihiBaslangic: "",
        isEmriUretimTarihiBitis: "",
        isEmriSayfasiTemizlensin: false,

        oneriGuvenliStokDikkateAlinsin: true,
        oneriSatinalmaTalepleriDikkateAlinsin: true,
        oneriSatinalmaSiparisleriDikkateAlinsin: true,
        oneriIsEmriIhtiyaclariDikkateAlinsin: true,
        oneriStoklarDikkateAlinsin: true,
        oneriMinimumSiparisMiktariDikkateAlinsin: true,
        oneriPartiBuyukluguDikkateAlinsin: true,
        oneriGosterimTipi: "ozet",
        oneriSadeceIhtiyacVerenler: false,
      },

      gridGosterimTipi: "ozet",
    };
  },

  methods: {
    bosSiparisDataSourceOlustur() {
      this.siparisDataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });
    },

    bosIsEmriDataSourceOlustur() {
      this.isEmriDataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });
    },

    bosOneriDataSourceOlustur() {
      this.oneriDataSource = new DataSource({
        store: new ArrayStore({
          data: [],
          key: "ID",
        }),
      });
    },

    SiparisKriterTemizle() {
      this.form.siparisEvrakNoBaslangic = "";
      this.form.siparisEvrakNoBitis = "";
      this.form.siparisStokKoduBaslangic = "";
      this.form.siparisStokKoduBitis = "";
      this.form.siparisCariKoduBaslangic = "";
      this.form.siparisCariKoduBitis = "";
      this.form.siparisGrupKoduBaslangic = "";
      this.form.siparisGrupKoduBitis = "";
      this.form.siparisSiparisTarihiBaslangic = "";
      this.form.siparisSiparisTarihiBitis = "";
      this.form.siparisTeslimTarihiBaslangic = "";
      this.form.siparisTeslimTarihiBitis = "";
      this.form.siparislerSayfasiTemizlensin = false;

      this.selectedSiparisRows = [];
      this.selectedSiparisKeys = [];
      this.bosSiparisDataSourceOlustur();
    },

    IsEmriKriterTemizle() {
      this.form.isEmriDurum = "A";
      this.form.isEmriEvrakNoBaslangic = "";
      this.form.isEmriEvrakNoBitis = "";
      this.form.isEmriUretimEmriNoBaslangic = "";
      this.form.isEmriUretimEmriNoBitis = "";
      this.form.isEmriSiparisNoBaslangic = "";
      this.form.isEmriSiparisNoBitis = "";
      this.form.isEmriCariKoduBaslangic = "";
      this.form.isEmriCariKoduBitis = "";
      this.form.isEmriAnaUrunKoduBaslangic = "";
      this.form.isEmriAnaUrunKoduBitis = "";
      this.form.isEmriUretimTarihiBaslangic = "";
      this.form.isEmriUretimTarihiBitis = "";
      this.form.isEmriSayfasiTemizlensin = false;

      this.selectedIsEmriRows = [];
      this.selectedIsEmriKeys = [];
      this.bosIsEmriDataSourceOlustur();
    },

    OneriKriterTemizle() {
      this.form.oneriGuvenliStokDikkateAlinsin = true;
      this.form.oneriSatinalmaTalepleriDikkateAlinsin = true;
      this.form.oneriSatinalmaSiparisleriDikkateAlinsin = true;
      this.form.oneriIsEmriIhtiyaclariDikkateAlinsin = true;
      this.form.oneriStoklarDikkateAlinsin = true;
      this.form.oneriMinimumSiparisMiktariDikkateAlinsin = true;
      this.form.oneriPartiBuyukluguDikkateAlinsin = true;
      this.form.oneriGosterimTipi = "ozet";
      this.form.oneriSadeceIhtiyacVerenler = false;
      this.gridGosterimTipi = "ozet";
      this.bosOneriDataSourceOlustur();
    },

    tarihDegeriHazirla(tarih) {
      if (!tarih) return "";
      return moment(tarih).format("YYYY-MM-DD");
    },

    siparisleriSec(rows) {
      const secilecekSatirlar = rows || [];
      const keys = secilecekSatirlar.map((x) => x.ID);

      this.selectedSiparisRows = secilecekSatirlar;
      this.selectedSiparisKeys = keys;

      this.$nextTick(() => {
        const grid =
          this.$refs.siparisGrid &&
          this.$refs.siparisGrid.instance &&
          this.$refs.siparisGrid.instance;

        if (grid) {
          grid.clearSelection();
          if (keys.length > 0) {
            grid.selectRows(keys, false);
          }
        }
      });
    },

    isEmirleriniSec(rows) {
      const secilecekSatirlar = rows || [];
      const keys = secilecekSatirlar.map((x) => x.ID);

      this.selectedIsEmriRows = secilecekSatirlar;
      this.selectedIsEmriKeys = keys;

      this.$nextTick(() => {
        const grid =
          this.$refs.isEmriGrid &&
          this.$refs.isEmriGrid.instance &&
          this.$refs.isEmriGrid.instance;

        if (grid) {
          grid.clearSelection();
          if (keys.length > 0) {
            grid.selectRows(keys, false);
          }
        }
      });
    },

    async SiparisListele() {
      if (this.form.siparislerSayfasiTemizlensin) {
        this.bosSiparisDataSourceOlustur();
        this.selectedSiparisRows = [];
        this.selectedSiparisKeys = [];
      }

      this.$vs.loading();

      const kriterler = {
        queryKey: "MalzemeIhtiyacPlanlamaSiparisler",
        metin1: this.form.siparisEvrakNoBaslangic || "",
        metin2: this.form.siparisEvrakNoBitis || "",
        metin3: this.form.siparisStokKoduBaslangic || "",
        metin4: this.form.siparisStokKoduBitis || "",
        metin5: this.form.siparisCariKoduBaslangic || "",
        metin6: this.form.siparisCariKoduBitis || "",
        metin7: this.form.siparisGrupKoduBaslangic || "",
        metin8: this.form.siparisGrupKoduBitis || "",
        metin9: this.tarihDegeriHazirla(
          this.form.siparisSiparisTarihiBaslangic
        ),
        metin10: this.tarihDegeriHazirla(this.form.siparisSiparisTarihiBitis),
        metin11: this.tarihDegeriHazirla(
          this.form.siparisTeslimTarihiBaslangic
        ),
        metin12: this.tarihDegeriHazirla(this.form.siparisTeslimTarihiBitis),
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          let satirlar = JSON.parse(response.data.data.dataJson || "[]");

          satirlar = satirlar.map((item, index) => {
            const sfMiktar = Number(item.SF_MIKTAR || 0);
            const kpMiktar = Number(item.KP_MIKTAR || 0);

            return {
              ID: index + 1,
              EVRAKNO: item.EVRAKNO || "",
              EVRAKLOGICALREF: item.EVRAKLOGICALREF || 0,
              SATIRLOGICALREF: item.SATIRLOGICALREF || 0,
              CARIKOD: item.CARIKOD || "",
              CARIAD: item.CARIAD || "",
              DEPO_KOD: item.DEPO_KOD || "",
              DEPO_AD: item.DEPO_AD || "",
              ACIKKAPALI: item.ACIKKAPALI || "",
              KOD: item.KOD || "",
              AD: item.AD || "",
              SF_MIKTAR: sfMiktar,
              KP_MIKTAR: kpMiktar,
              KALAN_MIKTAR: sfMiktar - kpMiktar,
              BIRIM: item.BIRIM || "",
              SIPARISTARIH: item.SIPARISTARIH || null,
              TESLIMTARIHI: item.TESLIMTARIHI || null,
              GRUPKODU: item.GRUPKODU || "",
            };
          });

          this.siparisDataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
              key: "ID",
            }),
          });

          this.$vs.notify({
            title: "Başarılı",
            text: "Siparişler listelendi.",
            color: "success",
            position: "top-center",
          });

          this.siparisleriSec(satirlar);
        }

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text:
            (error &&
              error.response &&
              error.response.data &&
              (error.response.data.Message || error.response.data.message)) ||
            "Listeleme sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    async IsEmriListele() {
      if (this.form.isEmriSayfasiTemizlensin) {
        this.bosIsEmriDataSourceOlustur();
        this.selectedIsEmriRows = [];
        this.selectedIsEmriKeys = [];
      }

      this.$vs.loading();

      const kriterler = {
        queryKey: "MalzemeIhtiyacPlanlamaIsEmirleri",
        metin1: this.form.isEmriDurum || "A",
        metin2: this.form.isEmriEvrakNoBaslangic || "",
        metin3: this.form.isEmriEvrakNoBitis || "",
        metin4: this.form.isEmriUretimEmriNoBaslangic || "",
        metin5: this.form.isEmriUretimEmriNoBitis || "",
        metin6: this.form.isEmriSiparisNoBaslangic || "",
        metin7: this.form.isEmriSiparisNoBitis || "",
        metin8: this.form.isEmriCariKoduBaslangic || "",
        metin9: this.form.isEmriCariKoduBitis || "",
        metin10: this.form.isEmriAnaUrunKoduBaslangic || "",
        metin11: this.form.isEmriAnaUrunKoduBitis || "",
        metin12: this.tarihDegeriHazirla(this.form.isEmriUretimTarihiBaslangic),
        metin13: this.tarihDegeriHazirla(this.form.isEmriUretimTarihiBitis),
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          let satirlar = JSON.parse(response.data.data.dataJson || "[]");

          satirlar = satirlar.map((item, index) => ({
            ID: index + 1,
            ACIKKAPALI: item.ACIKKAPALI || "",
            EVRAKNO: item.EVRAKNO || "",
            SIPARIS_NO: item.SIPARIS_NO || "",
            CARI_KOD: item.CARI_KOD || "",
            CARI_UNVAN: item.CARI_UNVAN || "",
            UE_NO: item.UE_NO || "",
            ISEMRI_NO: item.ISEMRI_NO || "",
            UE_TARIH: item.UE_TARIH || null,
            IS_ISTASYONU: item.IS_ISTASYONU || "",
            IS_ISTASYONU_ADI: item.IS_ISTASYONU_ADI || "",
            ANA_URUN_TURU: item.ANA_URUN_TURU || "",
            ANA_URUN_KODU: item.ANA_URUN_KODU || "",
            ANA_URUN_ACIK: item.ANA_URUN_ACIK || "",
            UE_PLN_MIKTAR: Number(item.UE_PLN_MIKTAR || 0),
            URETIM_MIKTARI: Number(item.URETIM_MIKTARI || 0),
            BAKIYE_MIKTAR: Number(item.BAKIYE_MIKTAR || 0),
            BIRIM: item.BIRIM || "",
          }));

          this.isEmriDataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
              key: "ID",
            }),
          });

          this.$vs.notify({
            title: "Başarılı",
            text: "İş emirleri listelendi.",
            color: "success",
            position: "top-center",
          });

          this.isEmirleriniSec(satirlar);
        }

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text:
            (error &&
              error.response &&
              error.response.data &&
              (error.response.data.Message || error.response.data.message)) ||
            "Listeleme sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    toplamAlanHesapla(item, alanPrefix) {
      let toplam = 0;

      for (let i = 1; i <= 6; i++) {
        const fieldNo = String(i).padStart(2, "0");
        toplam += Number(item[`${alanPrefix}_A${fieldNo}`] || 0);
      }

      return toplam;
    },

    async OneriHesapla() {
      this.$vs.loading();

      const seciliSiparisler = this.selectedSiparisRows || [];
      const seciliIsEmirleri = this.selectedIsEmriRows || [];

      const siparisEvrakNumaralari = seciliSiparisler
        .map((item) =>
          item && item.SATIRLOGICALREF != null
            ? Number(item.SATIRLOGICALREF)
            : null
        )
        .filter((item) => item != null && !isNaN(item));

      const isEmriEvrakNumaralari = seciliIsEmirleri
        .map((item) =>
          item && item.ISEMRI_NO ? String(item.ISEMRI_NO).trim() : ""
        )
        .filter((item) => item !== "");

      const seciliSiparisEvrakNolariIn = siparisEvrakNumaralari.length
        ? siparisEvrakNumaralari.join(",")
        : "0";

      const seciliIsEmriEvrakNolariIn = isEmriEvrakNumaralari.length
        ? `'${isEmriEvrakNumaralari.join("','")}'`
        : "'0'";

      const requestModel = {
        queryKey: "MalzemeIhtiyacPlanlamaOneriHesapla",
        metin1: this.form.oneriGuvenliStokDikkateAlinsin ? "1" : "0",
        metin2: this.form.oneriSatinalmaTalepleriDikkateAlinsin ? "1" : "0",
        metin3: this.form.oneriSatinalmaSiparisleriDikkateAlinsin ? "1" : "0",
        metin4: this.form.oneriIsEmriIhtiyaclariDikkateAlinsin ? "1" : "0",
        metin5: this.form.oneriStoklarDikkateAlinsin ? "1" : "0",
        metin6: this.form.oneriMinimumSiparisMiktariDikkateAlinsin ? "1" : "0",
        metin7: this.form.oneriPartiBuyukluguDikkateAlinsin ? "1" : "0",
        metin8: seciliSiparisEvrakNolariIn,
        metin9: seciliIsEmriEvrakNolariIn,
        metin10: this.form.oneriSadeceIhtiyacVerenler ? "1" : "0",
      };

      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          requestModel
        );

        if (response.status === 200) {
          this.gridGosterimTipi = this.form.oneriGosterimTipi;

          let satirlar = JSON.parse(response.data.data.dataJson || "[]");

          satirlar = satirlar.map((item, index) => {
            const row = {
              ID: index + 1,
              KOD: item.KOD || "",
              AD: item.AD || "",
              STOK: Number(item.STOK || 0),
              GUVENLISTOK: Number(item.GUVENLISTOK || 0),

              SSP_A01: Number(item.SSP_A01 || 0),
              SSP_A02: Number(item.SSP_A02 || 0),
              SSP_A03: Number(item.SSP_A03 || 0),
              SSP_A04: Number(item.SSP_A04 || 0),
              SSP_A05: Number(item.SSP_A05 || 0),
              SSP_A06: Number(item.SSP_A06 || 0),

              SAS_A01: Number(item.SAS_A01 || 0),
              SAS_A02: Number(item.SAS_A02 || 0),
              SAS_A03: Number(item.SAS_A03 || 0),
              SAS_A04: Number(item.SAS_A04 || 0),
              SAS_A05: Number(item.SAS_A05 || 0),
              SAS_A06: Number(item.SAS_A06 || 0),

              TLP_A01: Number(item.TLP_A01 || 0),
              TLP_A02: Number(item.TLP_A02 || 0),
              TLP_A03: Number(item.TLP_A03 || 0),
              TLP_A04: Number(item.TLP_A04 || 0),
              TLP_A05: Number(item.TLP_A05 || 0),
              TLP_A06: Number(item.TLP_A06 || 0),

              IEM_A01: Number(item.IEM_A01 || 0),
              IEM_A02: Number(item.IEM_A02 || 0),
              IEM_A03: Number(item.IEM_A03 || 0),
              IEM_A04: Number(item.IEM_A04 || 0),
              IEM_A05: Number(item.IEM_A05 || 0),
              IEM_A06: Number(item.IEM_A06 || 0),

              MPS_IHT_A01: Number(item.MPS_IHT_A01 || 0),
              MPS_IHT_A02: Number(item.MPS_IHT_A02 || 0),
              MPS_IHT_A03: Number(item.MPS_IHT_A03 || 0),
              MPS_IHT_A04: Number(item.MPS_IHT_A04 || 0),
              MPS_IHT_A05: Number(item.MPS_IHT_A05 || 0),
              MPS_IHT_A06: Number(item.MPS_IHT_A06 || 0),

              IHTIYAC_A01: Number(item.IHTIYAC_A01 || 0),
              IHTIYAC_A02: Number(item.IHTIYAC_A02 || 0),
              IHTIYAC_A03: Number(item.IHTIYAC_A03 || 0),
              IHTIYAC_A04: Number(item.IHTIYAC_A04 || 0),
              IHTIYAC_A05: Number(item.IHTIYAC_A05 || 0),
              IHTIYAC_A06: Number(item.IHTIYAC_A06 || 0),

              MEVCUT_A01: Number(item.MEVCUT_A01 || 0),
              MEVCUT_A02: Number(item.MEVCUT_A02 || 0),
              MEVCUT_A03: Number(item.MEVCUT_A03 || 0),
              MEVCUT_A04: Number(item.MEVCUT_A04 || 0),
              MEVCUT_A05: Number(item.MEVCUT_A05 || 0),
              MEVCUT_A06: Number(item.MEVCUT_A06 || 0),

              KALAN_A01: Number(item.KALAN_A01 || 0),
              KALAN_A02: Number(item.KALAN_A02 || 0),
              KALAN_A03: Number(item.KALAN_A03 || 0),
              KALAN_A04: Number(item.KALAN_A04 || 0),
              KALAN_A05: Number(item.KALAN_A05 || 0),
              KALAN_A06: Number(item.KALAN_A06 || 0),
            };

            row.TOPLAM_IHTIYAC = this.toplamAlanHesapla(row, "IHTIYAC");
            row.TOPLAM_MEVCUT = this.toplamAlanHesapla(row, "MEVCUT");
            row.TOPLAM_KALAN = this.toplamAlanHesapla(row, "KALAN");

            return row;
          });

          this.oneriDataSource = new DataSource({
            store: new ArrayStore({
              data: satirlar,
              key: "ID",
            }),
          });

          this.$vs.notify({
            title: "Başarılı",
            text: "Öneri hesaplama tamamlandı.",
            color: "success",
            position: "top-center",
          });
        }

        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text:
            (error &&
              error.response &&
              error.response.data &&
              (error.response.data.Message || error.response.data.message)) ||
            "Öneri hesaplama sırasında hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },

    onSiparisSelectionChanged(e) {
      this.selectedSiparisRows = e.selectedRowsData || [];
      this.selectedSiparisKeys = e.selectedRowKeys || [];
    },

    onIsEmriSelectionChanged(e) {
      this.selectedIsEmriRows = e.selectedRowsData || [];
      this.selectedIsEmriKeys = e.selectedRowKeys || [];
    },

    onOneriCellPrepared(e) {
      if (!e.column) return;

      const dataField = e.column.dataField || "";
      const caption = e.column.caption || "";

      if (e.rowType === "data") {
        const ayMatch = dataField.match(/_A(\d{2})$/);

        if (ayMatch) {
          const ayNo = Number(ayMatch[1]);
          if (ayNo % 2 === 1) {
            e.cellElement.style.backgroundColor = "#eef7ff";
          }
        }

        if (
          dataField.startsWith("KALAN_A") ||
          dataField === "TOPLAM_KALAN" ||
          caption === "Kalan" ||
          caption === "Toplam Kalan"
        ) {
          const value = Number(e.value || 0);

          e.cellElement.style.fontWeight = "700";

          if (value < 0) {
            e.cellElement.style.color = "#ff4d4f";
          } else if (value > 0) {
            e.cellElement.style.color = "#28a745";
          } else {
            e.cellElement.style.color = "#1976d2";
          }
        }
      }

      if (e.rowType === "header") {
        if (typeof caption === "string") {
          const ayBaslikMi = this.ayBasliklari.includes(caption);

          if (ayBaslikMi) {
            const ayIndex = this.ayBasliklari.indexOf(caption) + 1;
            if (ayIndex % 2 === 1) {
              e.cellElement.style.backgroundColor = "#dff1ff";
            }
          }
        }
      }
    },
  },
};
</script>

<style>
.ColumnsAutomatic {
  color: #db4747;
  background-color: aliceblue;
}

.ay-group-blue {
  background-color: #eef7ff;
}
</style>
