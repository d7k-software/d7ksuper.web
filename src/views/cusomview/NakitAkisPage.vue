<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>GBP</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-4/12">
            <h4 style="text-align: center">KASA</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.TL_TUTAR | toCurrency("TRY") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.EURO_TUTAR | toCurrency("€") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.DOLAR_TUTAR | toCurrency("$") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ kasa.GBP_TUTAR | toCurrency("£") }}</h4>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vr"></div>
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>GBP</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-2/12" style="text-align: left">
            <h4>BANKA</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.TL_TUTAR | toCurrency("TRY") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.EURO_TUTAR | toCurrency("€") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.DOLAR_TUTAR | toCurrency("$") }}</h4>
          </div>
          <div class="vx-col w-full lg:w-2/12" style="text-align: center">
            <h4>{{ banka.GBP_TUTAR | toCurrency("£") }}</h4>
          </div>
        </div>
      </div>
    </div>
    <br />
    <vs-divider />
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="btn-group">
          <vs-button type="border" active @click="weeks"
            >ÖNÜMÜZDEKİ 12 HAFTA</vs-button
          >
          <vs-button type="border" @click="mounts">ÖNÜMÜZDEKİ 12 AY</vs-button>
        </div>
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full">
            <!-- Dönem Başı datagrid -->
            <DxDataGrid
              id="employees"
              :data-source="donembasiGrid"
              :root-value="-1"
              :show-row-lines="true"
              :show-borders="true"
              key-expr="ID"
              :allow-column-reordering="true"
            >
              <DxScrolling />
              <DxSelection mode="single" />
              <DxPaging :enabled="false" />
              <DxColumn
                data-field="TITLE"
                caption
                width="229px"
                :fixed="true"
              />
              <DxColumn :caption="caption[0]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL1"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                ></DxColumn>
                <DxColumn
                  data-field="EUR1"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                />
                <DxColumn
                  data-field="USD1"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                />
                <DxColumn
                  data-field="GBP1"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                />
                <DxColumn
                  data-field="TUTAR1"
                  caption="TL CİNSİNDEN TUTAR"
                  size="9px !important;"
                  alignment="right"
                  width="100px"
                />
              </DxColumn>
              <DxColumn :caption="caption[1]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL2"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR2"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD2"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP2"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR2"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[2]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL3"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR3"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD3"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP3"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR3"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[3]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL4"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR4"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD4"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP4"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR4"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[4]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL5"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR5"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD5"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP5"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR5"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[5]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL6"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR6"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD6"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP6"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR6"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[6]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL7"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR7"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD7"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP7"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR7"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[7]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL8"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR8"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD8"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP8"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR8"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[8]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL9"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR9"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD9"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP9"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR9"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[9]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL10"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR10"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD10"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP10"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR10"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[10]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL11"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR11"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD11"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP11"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR11"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
              <DxColumn :caption="caption[11]" alignment="center" width="100px">
                <DxColumn
                  data-field="TL12"
                  caption="TL"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="EUR12"
                  caption="EUR"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="USD12"
                  caption="USD"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="GBP12"
                  caption="GBP"
                  alignment="right"
                  width="100px"
                  format="#,##0"
                  cssClass="ColumnsAutomatic"
                />
                <DxColumn
                  data-field="TUTAR12"
                  caption="TL CİNSİNDEN TUTAR"
                  alignment="right"
                  width="100px"
                  cssClass="ColumnsAutomatic"
                />
              </DxColumn>
            </DxDataGrid>

            <div class="vx-row">
              <div
                class="vx-col w-full"
                style="max-height: 700px; overflow: auto"
              >
                <!-- Nakit akış giriş gridi -->
                <DxDataGrid
                  id="employees"
                  :data-source="girisGrid1"
                  :root-value="-1"
                  :show-row-lines="true"
                  :show-borders="true"
                  key-expr="ID"
                  :show-column-headers="false"
                  :allow-column-reordering="true"
                >
                  <DxScrolling />
                  <DxSelection mode="single" />
                  <DxPaging :enabled="false" />
                  <DxColumn
                    data-field="TITLE"
                    caption
                    width="199px"
                    :fixed="true"
                    cssClass="ColumnsAutomatic"
                  />
                  <DxColumn
                    :caption="caption[0]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL1"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    ></DxColumn>
                    <DxColumn
                      data-field="EUR1"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="USD1"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="GBP1"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="TUTAR1"
                      caption="TL CİNSİNDEN TUTAR"
                      size="9px !important;"
                      alignment="right"
                      width="100px"
                      cssClass="ColumnsAutomatic"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[1]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL2"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR2"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD2"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP2"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR2"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[2]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL3"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR3"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD3"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP3"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR3"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[3]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL4"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR4"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD4"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP4"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR4"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[4]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL5"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR5"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD5"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP5"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR5"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[5]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL6"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR6"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD6"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP6"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR6"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[6]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL7"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR7"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD7"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP7"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR7"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[7]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL8"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR8"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD8"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP8"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR8"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[8]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL9"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR9"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD9"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP9"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR9"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[9]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL10"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR10"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD10"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP10"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR10"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[10]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL11"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR11"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD11"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP11"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR11"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[11]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL12"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR12"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD12"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP12"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR12"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxMasterDetail
                    :enabled="true"
                    template="masterDetailTemplate"
                  />
                  <template #masterDetailTemplate="{ data }">
                    <DxDataGrid
                      id="employees2"
                      :data-source="girisGrid2"
                      :root-value="-1"
                      :show-column-headers="false"
                      :show-row-lines="true"
                      :show-borders="true"
                      key-expr="ID"
                      @row-expanding="girisdetay"
                      :word-wrap-enabled="true"
                      :allow-column-reordering="true"
                    >
                      <DxSelection mode="single" />
                      <DxScrolling />
                      <DxPaging :enabled="false" />
                      <DxColumn
                        data-field="TITLE"
                        caption
                        width="198px"
                        :fixed="true"
                        cssClass="ColumnsAutomatic2"
                      />
                      <DxColumn
                        :caption="caption[0]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL1"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        ></DxColumn>
                        <DxColumn
                          data-field="EUR1"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD1"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP1"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR1"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[1]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL2"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR2"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD2"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP2"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR2"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[2]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL3"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR3"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD3"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP3"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR3"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[3]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL4"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR4"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD4"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP4"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR4"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[4]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL5"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR5"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD5"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP5"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR5"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[5]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL6"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR6"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD6"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP6"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR6"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[6]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL7"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR7"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD7"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP7"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR7"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[7]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL8"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR8"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD8"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP8"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR8"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[8]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL9"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR9"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD9"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP9"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR9"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[9]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL10"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR10"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD10"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP10"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR10"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[10]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL11"
                          caption="TL"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="EUR11"
                          caption="EUR"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="USD11"
                          caption="USD"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="GBP11"
                          caption="GBP"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="TUTAR11"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[11]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL12"
                          caption="TL"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="EUR12"
                          caption="EUR"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="USD12"
                          caption="USD"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="GBP12"
                          caption="GBP"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="TUTAR12"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxMasterDetail
                        :enabled="true"
                        template="masterDetailTemplate2"
                      />
                      <template #masterDetailTemplate2="{ data }">
                        <DxDataGrid
                          id="employees2"
                          :data-source="girisGrid3"
                          :root-value="-1"
                          :show-column-headers="false"
                          :show-row-lines="true"
                          :show-borders="true"
                          key-expr="ID"
                          :word-wrap-enabled="true"
                          :allow-column-reordering="true"
                        >
                          <DxScrolling />
                          <DxPaging :enabled="false" />
                          <DxColumn
                            data-field="AD"
                            caption
                            width="227px"
                            :fixed="true"
                          />
                          <DxColumn
                            :caption="caption[0]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL1"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            ></DxColumn>
                            <DxColumn
                              data-field="EUR1"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD1"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP1"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR1"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[1]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL2"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR2"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD2"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP2"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR2"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[2]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL3"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR3"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD3"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP3"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR3"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[3]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL4"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR4"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD4"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP4"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR4"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[4]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL5"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR5"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD5"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP5"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR5"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[5]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL6"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR6"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD6"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP6"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR6"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[6]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL7"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR7"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD7"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP7"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR7"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[7]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL8"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR8"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD8"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP8"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR8"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[8]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL9"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR9"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD9"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP9"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR9"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[9]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL10"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR10"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD10"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP10"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR10"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[10]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL11"
                              caption="TL"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="EUR11"
                              caption="EUR"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="USD11"
                              caption="USD"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="GBP11"
                              caption="GBP"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="TUTAR11"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[11]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL12"
                              caption="TL"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="EUR12"
                              caption="EUR"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="USD12"
                              caption="USD"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="GBP12"
                              caption="GBP"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="TUTAR12"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                        </DxDataGrid>
                      </template>
                    </DxDataGrid>
                  </template>
                </DxDataGrid>

                <!-- Nakit akış çıkış gridi -->

                <DxDataGrid
                  id="employees"
                  :data-source="cikisGrid1"
                  :root-value="-1"
                  :show-row-lines="true"
                  :show-borders="true"
                  key-expr="ID"
                  :show-column-headers="false"
                  :allow-column-reordering="true"
                >
                  <DxScrolling />
                  <DxSelection mode="single" />
                  <DxPaging :enabled="false" />
                  <DxColumn
                    data-field="TITLE"
                    caption
                    width="199px"
                    :fixed="true"
                    cssClass="ColumnsAutomatic"
                  />
                  <DxColumn
                    :caption="caption[0]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL1"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    ></DxColumn>
                    <DxColumn
                      data-field="EUR1"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="USD1"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="GBP1"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="TUTAR1"
                      caption="TL CİNSİNDEN TUTAR"
                      size="9px !important;"
                      alignment="right"
                      width="100px"
                      cssClass="ColumnsAutomatic"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[1]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL2"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR2"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD2"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP2"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR2"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[2]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL3"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR3"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD3"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP3"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR3"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[3]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL4"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR4"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD4"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP4"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR4"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[4]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL5"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR5"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD5"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP5"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR5"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[5]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL6"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR6"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD6"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP6"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR6"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[6]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL7"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR7"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD7"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP7"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR7"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[7]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL8"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR8"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD8"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP8"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR8"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[8]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL9"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR9"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD9"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP9"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR9"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[9]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL10"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR10"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD10"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP10"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR10"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[10]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL11"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR11"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD11"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP11"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR11"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[11]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL12"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR12"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD12"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP12"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR12"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxMasterDetail
                    :enabled="true"
                    template="masterDetailTemplate"
                  />
                  <template #masterDetailTemplate="{ data }">
                    <DxDataGrid
                      id="employees2"
                      :data-source="cikisGrid2"
                      :root-value="-1"
                      :show-column-headers="false"
                      :show-row-lines="true"
                      :show-borders="true"
                      key-expr="ID"
                      @row-expanding="cikisdetay"
                      :word-wrap-enabled="true"
                      :allow-column-reordering="true"
                    >
                      <DxSelection mode="single" />
                      <DxScrolling />
                      <DxPaging :enabled="false" />
                      <DxColumn
                        data-field="TITLE"
                        caption
                        width="198px"
                        :fixed="true"
                        cssClass="ColumnsAutomatic2"
                      />
                      <DxColumn
                        :caption="caption[0]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL1"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        ></DxColumn>
                        <DxColumn
                          data-field="EUR1"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD1"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP1"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR1"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[1]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL2"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR2"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD2"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP2"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR2"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[2]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL3"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR3"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD3"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP3"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR3"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[3]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL4"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR4"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD4"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP4"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR4"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[4]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL5"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR5"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD5"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP5"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR5"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[5]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL6"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR6"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD6"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP6"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR6"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[6]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL7"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR7"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD7"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP7"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR7"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[7]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL8"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR8"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD8"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP8"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR8"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[8]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL9"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR9"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD9"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP9"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR9"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[9]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL10"
                          caption="TL"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="EUR10"
                          caption="EUR"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="USD10"
                          caption="USD"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="GBP10"
                          caption="GBP"
                          alignment="right"
                          format="#,##0"
                          width="100px"
                        />
                        <DxColumn
                          data-field="TUTAR10"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[10]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL11"
                          caption="TL"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="EUR11"
                          caption="EUR"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="USD11"
                          caption="USD"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="GBP11"
                          caption="GBP"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="TUTAR11"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxColumn
                        :caption="caption[11]"
                        alignment="center"
                        width="100px"
                      >
                        <DxColumn
                          data-field="TL12"
                          caption="TL"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="EUR12"
                          caption="EUR"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="USD12"
                          caption="USD"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="GBP12"
                          caption="GBP"
                          alignment="right"
                          width="100px"
                          format="#,##0"
                        />
                        <DxColumn
                          data-field="TUTAR12"
                          caption="TL CİNSİNDEN TUTAR"
                          alignment="right"
                          width="100px"
                        />
                      </DxColumn>
                      <DxMasterDetail
                        :enabled="true"
                        template="masterDetailTemplate2"
                      />
                      <template #masterDetailTemplate2="{ data }">
                        <DxDataGrid
                          id="employees2"
                          :data-source="cikisGrid3"
                          :root-value="-1"
                          :show-column-headers="false"
                          :show-row-lines="true"
                          :show-borders="true"
                          key-expr="ID"
                          :word-wrap-enabled="true"
                          :allow-column-reordering="true"
                        >
                          <DxScrolling />
                          <DxPaging :enabled="false" />
                          <DxColumn
                            data-field="AD"
                            caption
                            width="227px"
                            :fixed="true"
                          />
                          <DxColumn
                            :caption="caption[0]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL1"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            ></DxColumn>
                            <DxColumn
                              data-field="EUR1"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD1"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP1"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR1"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[1]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL2"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR2"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD2"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP2"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR2"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[2]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL3"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR3"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD3"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP3"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR3"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[3]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL4"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR4"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD4"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP4"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR4"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[4]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL5"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR5"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD5"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP5"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR5"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[5]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL6"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR6"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD6"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP6"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR6"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[6]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL7"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR7"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD7"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP7"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR7"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[7]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL8"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR8"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD8"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP8"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR8"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[8]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL9"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR9"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD9"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP9"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR9"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[9]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL10"
                              caption="TL"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="EUR10"
                              caption="EUR"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="USD10"
                              caption="USD"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="GBP10"
                              caption="GBP"
                              alignment="right"
                              format="#,##0"
                              width="100px"
                            />
                            <DxColumn
                              data-field="TUTAR10"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[10]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL11"
                              caption="TL"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="EUR11"
                              caption="EUR"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="USD11"
                              caption="USD"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="GBP11"
                              caption="GBP"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="TUTAR11"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                          <DxColumn
                            :caption="caption[11]"
                            alignment="center"
                            width="100px"
                          >
                            <DxColumn
                              data-field="TL12"
                              caption="TL"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="EUR12"
                              caption="EUR"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="USD12"
                              caption="USD"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="GBP12"
                              caption="GBP"
                              alignment="right"
                              width="100px"
                              format="#,##0"
                            />
                            <DxColumn
                              data-field="TUTAR12"
                              caption="TL CİNSİNDEN TUTAR"
                              alignment="right"
                              width="100px"
                            />
                          </DxColumn>
                        </DxDataGrid>
                      </template>
                    </DxDataGrid>
                  </template>
                </DxDataGrid>

                <!-- Nakit akış gridi -->
                <DxDataGrid
                  id="employees"
                  :data-source="nakitakisGrid"
                  :root-value="-1"
                  :show-row-lines="true"
                  :show-borders="true"
                  key-expr="ID"
                  @row-expanding="detay1"
                  :show-column-headers="false"
                  :allow-column-reordering="true"
                >
                  <DxScrolling />
                  <DxSelection mode="single" />
                  <DxPaging :enabled="false" />
                  <DxColumn
                    data-field="TITLE"
                    caption
                    width="229px"
                    :fixed="true"
                    cssClass="ColumnsAutomatic"
                  />
                  <DxColumn
                    :caption="caption[0]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL1"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    ></DxColumn>
                    <DxColumn
                      data-field="EUR1"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="USD1"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="GBP1"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                      cssClass="ColumnsAutomatic"
                    />
                    <DxColumn
                      data-field="TUTAR1"
                      caption="TL CİNSİNDEN TUTAR"
                      size="9px !important;"
                      alignment="right"
                      width="100px"
                      cssClass="ColumnsAutomatic"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[1]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL2"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR2"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD2"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP2"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR2"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[2]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL3"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR3"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD3"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP3"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR3"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[3]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL4"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR4"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD4"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP4"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR4"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[4]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL5"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR5"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD5"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP5"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR5"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[5]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL6"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR6"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD6"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP6"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR6"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[6]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL7"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR7"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD7"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP7"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR7"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[7]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL8"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR8"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD8"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP8"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR8"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[8]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL9"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR9"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD9"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP9"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR9"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[9]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL10"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR10"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD10"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP10"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR10"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[10]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL11"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR11"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD11"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP11"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR11"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                  <DxColumn
                    :caption="caption[11]"
                    alignment="center"
                    width="100px"
                  >
                    <DxColumn
                      data-field="TL12"
                      caption="TL"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="EUR12"
                      caption="EUR"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="USD12"
                      caption="USD"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="GBP12"
                      caption="GBP"
                      alignment="right"
                      width="100px"
                      format="#,##0"
                    />
                    <DxColumn
                      data-field="TUTAR12"
                      caption="TL CİNSİNDEN TUTAR"
                      alignment="right"
                      width="100px"
                    />
                  </DxColumn>
                </DxDataGrid>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
  DxSorting,
  DxScrolling,
  DxPaging,
} from "devextreme-vue/data-grid";
import { DxTreeList, DxLookup } from "devextreme-vue/tree-list";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";

export default {
  components: {
    DxDataGrid,
    DxTreeList,
    DxColumn,
    DataSource,
    ArrayStore,
    DxLookup,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxSorting,
    DxPaging,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    notify,
    DxScrolling,
  },
  data() {
    return {
      caption: [],
      isMaster: true,
      donembasiGrid: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      nakitakisGrid: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      girisGrid1: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      girisGrid2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      girisGrid3: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      cikisGrid1: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      cikisGrid2: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      cikisGrid3: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),

      banka: {
        TL_TUTAR: "",
        EURO_TUTAR: "",
        DOLAR_TUTAR: "",
        GBP_TUTAR: "",
      },
      kasa: {
        TL_TUTAR: "",
        EURO_TUTAR: "",
        DOLAR_TUTAR: "",
        GBP_TUTAR: "",
      },
      requestKabakus: {
        startDate: "",
        endDate: "",
        tip: "",
      },
      aylar: [],
      haftalar: [],
      gelenBirimler: [],
    };
  },

  methods: {
    async detay1(e) {
      // console.log(e);
    },
    //içerdeki datanın kontrolü için kullanılıyor tetiklemek gerekiyor.
    async scrollic() {
      //  console.log(document.getElementsByClassName("dx-scrollable-wrapper"));
      if (
        document.getElementsByClassName("dx-scrollable-wrapper")[3] != undefined
      ) {
        document
          .getElementsByClassName("dx-scrollable-wrapper")[3]
          .childNodes[0].addEventListener("scroll", (e) => {
            document.getElementsByClassName(
              "dx-scrollable-wrapper"
            )[1].childNodes[0].scrollLeft = e.target.scrollLeft;
          });
        this.scrollControl();
      }
    },
    // Dışardaki scroll kontrolü için kullanılıyor dış datayı çağırırken tetiklemek gerekiyor.
    async scrollControl() {
      const scrollableWrappers = document.getElementsByClassName(
        "dx-scrollable-wrapper"
      );

      if (scrollableWrappers.length > 1) {
        // Her scrollable-wrapper için scroll event ekle
        Array.from(scrollableWrappers).forEach((wrapper, index) => {
          const scrollable = wrapper.childNodes[0]; // Scrollable alanı al

          if (scrollable) {
            scrollable.addEventListener("scroll", (e) => {
              const scrollLeft = e.target.scrollLeft;

              // Scroll yapılan tablo dışındaki tüm tablolara aynı scrollLeft değerini uygula
              Array.from(scrollableWrappers).forEach(
                (otherWrapper, otherIndex) => {
                  if (otherIndex !== index) {
                    const otherScrollable = otherWrapper.childNodes[0];
                    if (
                      otherScrollable &&
                      otherScrollable.scrollLeft !== scrollLeft
                    ) {
                      otherScrollable.scrollLeft = scrollLeft;
                    }
                  }
                }
              );
            });
          }
        });
      } else {
        console.error("Yeterli sayıda scrollable-wrapper bulunamadı.");
      }
      // console.log("");
      // document
      //   .getElementsByClassName("dx-scrollable-wrapper")[1]
      //   .childNodes[0].addEventListener("scroll", (e) => {
      //     if (
      //       document.getElementsByClassName("dx-scrollable-wrapper")[2] !=
      //       undefined
      //     ) {
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[2].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[3].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[4].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[5].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[6].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[7].childNodes[0].scrollLeft = e.target.scrollLeft;
      //       document.getElementsByClassName(
      //         "dx-scrollable-wrapper"
      //       )[8].childNodes[0].scrollLeft = e.target.scrollLeft;
      //     }
      //   });
    },

    //Haftalık takvimleri getiriyor ve caption kısmına dolduruyor.
    async weeks() {
      this.$vs.loading();
      this.caption = [];
      var res = await this.$http.get("MountWeek/HaftalariGetir");
      this.haftalar = res.data;
      res.data.forEach((element) => {
        this.caption.push(element.hafta + ". Hafta - " + element.yil);
      });
      this.detay();
      this.$vs.loading.close();
    },
    //Aylık takvimleri getiriyor ve caption kısmına dolduruyor.
    async mounts() {
      this.$vs.loading();
      this.caption = [];
      var res = await this.$http.get("MountWeek/AylariGetir");
      this.aylar = res.data;
      this.detay();
      res.data.forEach((element) => {
        this.caption.push(element.ay + ". Ay - " + element.yil);
      });
      this.aylikData();
      this.$vs.loading.close();
    },
    //Haftalık üst dataları getiriyor ve detay kısmına dolduruyor.
    async detay() {
      this.$vs.loading();

      this.girisGrid1 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.girisGrid2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.cikisGrid1 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.cikisGrid2 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.donembasiGrid = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.nakitakisGrid = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikTL",
      };
      var responsetl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikUSD",
      };
      var responseusd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarHaftalikEURO",
      };
      var responseeur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      //Yurtdışı alttakiler
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikTL",
      };
      var yurtdisiTl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikUSD",
      };
      var yurtdisiUsd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarHaftalikEURO",
      };
      var yurtdisiEur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      var nakitGirisler = {};
      nakitGirisler.TITLE = "NAKİT GİRİŞLERİ";

      var nakitCikislar = {};
      nakitCikislar.TITLE = "NAKİT ÇIKIŞLAR";

      var donembasi = {};
      donembasi.TITLE = "DÖNEM BAŞI";

      var netnakitakis = {};
      netnakitakis.TITLE = "NET NAKİT AKIŞ";

      var responseYurtdisieur = JSON.parse(yurtdisiEur.data.data.dataJson);
      var responseYurtdisiusd = JSON.parse(yurtdisiUsd.data.data.dataJson);
      var responseYurtdisitl = JSON.parse(yurtdisiTl.data.data.dataJson);
      var responseeurdata = JSON.parse(responseeur.data.data.dataJson);
      var responseusddata = JSON.parse(responseusd.data.data.dataJson);
      var responsetldata = JSON.parse(responsetl.data.data.dataJson);

      var paraModelYd = {};
      paraModelYd.TITLE = "Yurtdışı Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModelYd["TL" + index] = responseYurtdisitl[0]["TL" + index];
        paraModelYd["USD" + index] = responseYurtdisiusd[0]["USD" + index];
        paraModelYd["EUR" + index] = responseYurtdisieur[0]["EUR" + index];
      }

      var paraModels = {};
      paraModels.TITLE = "Yurtiçi Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModels["TL" + index] = responsetldata[0]["TL" + index];
        paraModels["USD" + index] = responseusddata[0]["USD" + index];
        paraModels["EUR" + index] = responseeurdata[0]["EUR" + index];
      }

      nakitGirisler.TL1 = paraModels.TL1 + paraModelYd.TL1;
      nakitGirisler.EUR1 = paraModels.EUR1 + paraModelYd.EUR1;
      nakitGirisler.USD1 = paraModels.USD1 + paraModelYd.USD1;
      //---------------------
      this.donembasiGrid.store().insert(donembasi);
      this.nakitakisGrid.store().insert(netnakitakis);
      this.girisGrid1.store().insert(nakitGirisler);

      this.girisGrid2.store().insert(paraModels);
      this.girisGrid2.store().insert(paraModelYd);

      this.cikisGrid1.store().insert(nakitCikislar);
      // this.cikisGrid2.store().insert();
      //---------------------
      this.donembasiGrid.reload();
      this.nakitakisGrid.reload();
      this.girisGrid1.reload();
      this.cikisGrid1.reload();
      this.girisGrid2.reload();
      this.cikisGrid2.reload();
      this.scrollControl();

      this.$vs.loading.close();
    },
    //Aylık üst dataları getiriyor ve detay kısmını tetikliyor.
    async aylikData() {
      this.$vs.loading();
      (this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      })),
        (this.kriterler1 = {
          queryKey: "YurticiAlacaklarAylikTL",
        });
      var responsetl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarAylikUSD",
      };
      var responseusd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurticiAlacaklarAylikEURO",
      };
      var responseeur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      // Yurtdışı alanı altta
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikTL",
      };
      var yurtdisiTl = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikUSD",
      };
      var yurtdisiUsd = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.kriterler1 = {
        queryKey: "YurtdisiAlacaklarAylikEURO",
      };
      var yurtdisiEur = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      var responseYurtdisieur = JSON.parse(yurtdisiEur.data.data.dataJson);
      var responseYurtdisiusd = JSON.parse(yurtdisiUsd.data.data.dataJson);
      var responseYurtdisitl = JSON.parse(yurtdisiTl.data.data.dataJson);
      var responseeurdata = JSON.parse(responseeur.data.data.dataJson);
      var responseusddata = JSON.parse(responseusd.data.data.dataJson);
      var responsetldata = JSON.parse(responsetl.data.data.dataJson);

      var paraModelYd = {};
      paraModelYd.TITLE = "Yurtdışı Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModelYd["TL" + index] = responseYurtdisitl[0]["TL" + index];
        paraModelYd["USD" + index] = responseYurtdisiusd[0]["USD" + index];
        paraModelYd["EUR" + index] = responseYurtdisieur[0]["EUR" + index];
      }

      var paraModels = {};
      paraModels.TITLE = "Yurtiçi Alacaklar";
      for (let index = 1; index < 13; index++) {
        paraModels["TL" + index] = responsetldata[0]["TL" + index];
        paraModels["USD" + index] = responseusddata[0]["USD" + index];
        paraModels["EUR" + index] = responseeurdata[0]["EUR" + index];
      }

      this.dataSource.store().insert(paraModels);
      this.dataSource.store().insert(paraModelYd);
      this.dataSource.reload();
      this.scrollControl();

      this.$vs.loading.close();
    },
    //Detay datalarını filtreleyip başlığa göre getiriyor, giris ve çıkış datalarını dolduruyor.
    async girisdetay(e) {
      e.component.collapseAll(-1);

      this.girisGrid3 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });
      this.cikisGrid3 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (this.caption[0].includes("Hafta")) {
        var satirlar = this.girisGrid2.store()._array;
        var seciliSatir = [];
        satirlar.forEach((item) => {
          if (item.ID == e.key) {
            seciliSatir.push(item);
          }
        });

        if (seciliSatir[0].TITLE == "Yurtiçi Alacaklar") {
          this.$vs.loading();

          //Yurtiçi Detay alttakiler
          this.kriterler1 = {
            queryKey: "YurticiAlacaklarHaftalikTLDetay",
          };
          var yurticiTlDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          this.kriterler1 = {
            queryKey: "YurticiAlacaklarHaftalikUSDDetay",
          };
          var yurticiUsdDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          this.kriterler1 = {
            queryKey: "YurticiAlacaklarHaftalikEURDetay",
          };
          var yurticiEurDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          //Detay istekleri üstte
          var responseYurticiEurDetay = JSON.parse(
            yurticiEurDetay.data.data.dataJson
          );
          var responseYurticiUsdDetay = JSON.parse(
            yurticiUsdDetay.data.data.dataJson
          );
          var responseYurticiTlDetay = JSON.parse(
            yurticiTlDetay.data.data.dataJson
          );

          var altDetayListesi = [];
          responseYurticiTlDetay.forEach((or) => {
            altDetayListesi.push(or);
          });

          responseYurticiUsdDetay.forEach((or) => {
            if (altDetayListesi.filter((q) => q.KOD == or.KOD).length == 0) {
              altDetayListesi.push(or);
            }
          });
          responseYurticiEurDetay.forEach((or) => {
            if (altDetayListesi.filter((q) => q.KOD == or.KOD).length == 0) {
              altDetayListesi.push(or);
            }
          });

          altDetayListesi.forEach((or) => {
            var usdSatirlari = responseYurticiUsdDetay.filter(
              (q) => q.KOD == or.KOD
            );

            if (usdSatirlari.length > 0) {
              for (let index = 1; index < 13; index++) {
                or["USD" + index] = usdSatirlari[0]["USD" + index];
              }
            }

            //eur
            var eurSatirlari = responseYurticiEurDetay.filter(
              (q) => q.KOD == or.KOD
            );

            if (eurSatirlari.length > 0) {
              for (let index = 1; index < 13; index++) {
                or["EUR" + index] = eurSatirlari[0]["EUR" + index];
              }
            }

            this.girisGrid3.store().insert(or);
          });
          //console.log(altDetayListesi);

          this.girisGrid3.reload();
          this.$vs.loading.close();
          this.scrollic();
        } else if (seciliSatir[0].TITLE == "Yurtdışı Alacaklar") {
          this.$vs.loading();

          //Yurtiçi Detay alttakiler
          this.kriterler1 = {
            queryKey: "YurtdisiAlacaklarHaftalikTLDetay",
          };
          var yurtdisiTlDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          this.kriterler1 = {
            queryKey: "YurtdisiAlacaklarHaftalikUSDDetay",
          };
          var yurtdisiUsdDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          this.kriterler1 = {
            queryKey: "YurtdisiAlacaklarHaftalikEURODetay",
          };
          var yurtdisiEurDetay = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            this.kriterler1
          );
          //Detay istekleri üstte
          var responseYurtdisiEurDetay = JSON.parse(
            yurtdisiEurDetay.data.data.dataJson
          );
          var responseYurtdisiUsdDetay = JSON.parse(
            yurtdisiUsdDetay.data.data.dataJson
          );
          var responseYurtdisiTlDetay = JSON.parse(
            yurtdisiTlDetay.data.data.dataJson
          );

          var altDetayListesi = [];
          responseYurtdisiTlDetay.forEach((or) => {
            altDetayListesi.push(or);
          });

          responseYurtdisiUsdDetay.forEach((or) => {
            if (altDetayListesi.filter((q) => q.KOD == or.KOD).length == 0) {
              altDetayListesi.push(or);
            }
          });
          responseYurtdisiEurDetay.forEach((or) => {
            if (altDetayListesi.filter((q) => q.KOD == or.KOD).length == 0) {
              altDetayListesi.push(or);
            }
          });

          altDetayListesi.forEach((or) => {
            var usdSatirlari = responseYurtdisiUsdDetay.filter(
              (q) => q.KOD == or.KOD
            );

            if (usdSatirlari.length > 0) {
              for (let index = 1; index < 13; index++) {
                or["USD" + index] = usdSatirlari[0]["USD" + index];
              }
            }

            //eur
            var eurSatirlari = responseYurtdisiEurDetay.filter(
              (q) => q.KOD == or.KOD
            );

            if (eurSatirlari.length > 0) {
              for (let index = 1; index < 13; index++) {
                or["EUR" + index] = eurSatirlari[0]["EUR" + index];
              }
            }

            this.girisGrid3.store().insert(or);
          });
          //console.log(altDetayListesi);

          this.girisGrid3.reload();
          this.$vs.loading.close();
          this.scrollic();
        } else {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtiçi Alacaklarda Data Yok",
            position: "bottom-center",
            color: "danger",
          });
          return;
        }
      } else if (this.caption[0].includes("Ay")) {
        var satirlar = this.dataGrid2.store()._array;
        var seciliSatir = [];
        satirlar.forEach((item) => {
          if (item.ID == e.key) {
            seciliSatir.push(item);
          }
        });
        if (seciliSatir[0].TITLE == "Yurtiçi Alacaklar") {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtiçi Aylık Alacaklarda Detay Data Yok",
            position: "bottom-center",
            color: "danger",
          });
        } else if (seciliSatir[0].TITLE == "Yurtdışı Alacaklar") {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtiçi Aylık Alacaklarda Detay Data Yok",
            position: "bottom-center",
            color: "danger",
          });
        }
      }
    },
    //
    async cikisdetay(e) {
      e.component.collapseAll(-1);

      this.cikisGrid3 = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      });

      if (this.caption[0].includes("Hafta")) {
        var satirlar = this.cikisGrid2.store()._array;
        var seciliSatir = [];
        satirlar.forEach((item) => {
          if (item.ID == e.key) {
            seciliSatir.push(item);
          }
        });

        if (seciliSatir[0].TITLE == "Yurtdışı Alacaklar") {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtdışı Alacaklarda Data Yokx",
            position: "bottom-center",
            color: "danger",
          });

          this.girisGrid3.reload();

          this.scrollic();
        } else {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtdışı Alacaklarda Data Yok",
            position: "bottom-center",
            color: "danger",
          });
          return;
        }
      } else if (this.caption[0].includes("Ay")) {
        var satirlar = this.dataGrid2.store()._array;
        var seciliSatir = [];
        satirlar.forEach((item) => {
          if (item.ID == e.key) {
            seciliSatir.push(item);
          }
        });
        if (seciliSatir[0].TITLE == "Yurtiçi Alacaklar") {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtiçi Aylık Alacaklarda Detay Data Yok",
            position: "bottom-center",
            color: "danger",
          });
        } else if (seciliSatir[0].TITLE == "Yurtdışı Alacaklar") {
          this.$vs.notify({
            title: "Data Yok",
            text: "Yurtiçi Aylık Alacaklarda Detay Data Yok",
            position: "bottom-center",
            color: "danger",
          });
        }
      }
    },

    async initBank() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "BankaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var bankaRes = JSON.parse(res.data.data.dataJson);

          bankaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.banka.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.banka.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.banka.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.banka.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
    async initKasa() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "KasaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var kasaRes = JSON.parse(res.data.data.dataJson);

          kasaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.kasa.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.kasa.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.kasa.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.kasa.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
    async initKobakus() {
      // console.log("kobaküs");
      // this.requestKabakus.startDate = new Date(
      //   new Date().getTime() - 15 * 24 * 60 * 60 * 1000
      // );
      // this.requestKabakus.endDate = new Date(new Date().getTime());
      // console.log(this.requestKabakus);
      // this.requestKabakus.tip = "Accounts";
      // await this.$http
      //   .post("Kobakus/HareketleriGetir", this.requestKabakus)
      //   .then((res) => {
      //     console.log(res);
      //   });
    },
    async initBankaKobakus() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "BankaHesapToplamlari",
      };
      var response = await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          var bankaRes = JSON.parse(res.data.data.dataJson);

          bankaRes.forEach((or) => {
            if (or.PARABIRIMI == "DOLAR") {
              this.banka.DOLAR_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "EURO") {
              this.banka.EURO_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "GBP") {
              this.banka.GBP_TUTAR = parseInt(or.TUTAR);
            }
            if (or.PARABIRIMI == "TL") {
              this.banka.TL_TUTAR = parseInt(or.TUTAR);
            }
          });
        });
      this.$vs.loading.close();
    },
  },
  mounted() {
    var userData = JSON.parse(localStorage.getItem("UserData"));
    var customerIdCode = userData.companies[0].customerId;
    this.$http
      .get("v1/User/GetComponentSettings?Id=" + customerIdCode)
      .then((BankaYetkisi) => {
        var yetkiKontrol = BankaYetkisi.data.data;
        yetkiKontrol.forEach((or) => {
          if (or.key == "BankaApidenmiGelecek") {
            if (or.value == "Evet") {
              this.initKobakus();
              //Yetki kobakus icin verildi - Sadece kobakus gelicekse burası yeterli
            } else {
              //Sİmdi banka ile kobakus gelecekmi kontrol edicem
              yetkiKontrol.forEach((s) => {
                if (s.key == "KobakusCekermi") {
                  if (s.value == "Evet") {
                    this.initBankaKobakus();
                    //Sİmdi Sorgu ile kobakus aynı anda çekilip toplanıyor
                    //console.log("Kobaküste Çeker");
                  } else {
                    this.initBank();
                    //Simdi sadece sorgu çekiliyor
                    // console.log("Banka geldi");
                  }
                }
              });
            }
          }
        });
      });
  },
  created() {
    this.initKasa();
  },
};
</script>

<style>
[dir] .dx-datagrid-rowsview .dx-master-detail-row > .dx-master-detail-cell {
  padding: 0px !important;
}

.vr {
  border-left: 3px solid #575757;
  height: 90px;
  position: absolute;
  left: 50%;
}
</style>
<style type="text/css">
.ColumnsAutomatic {
  color: #db4747;

  font-weight: bold;
}
.ColumnsAutomatic2 {
  color: #303030;
}
</style>
