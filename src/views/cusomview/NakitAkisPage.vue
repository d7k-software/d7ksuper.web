<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <h4>KASA</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>3.540.952,00 ₺</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>2.540.952,00 €</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>1.540.952,00 $</h4>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <div class="vr"></div>
      </div>
      <div class="vx-col w-full lg:w-5/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12" style="text-align: center"></div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>TL</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>EURO</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>DOLAR</h4>
          </div>
        </div>
        <vs-divider />
        <div class="vx-row">
          <div class="vx-col w-full lg:w-3/12">
            <h4>BANKA</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>3.540.952,00 ₺</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>2.540.952,00 €</h4>
          </div>
          <div class="vx-col w-full lg:w-3/12" style="text-align: center">
            <h4>1.540.952,00 $</h4>
          </div>
        </div>
      </div>
    </div>
    <br />
    <vs-divider />
    <div class="vx-row">
      <div class="vx-col w-full">
        <div class="btn-group">
          <vs-button type="border">ÖNÜMÜZDEKİ 3 AY</vs-button>
          <vs-button type="border">ÖNÜMÜZDEKİ 12 AY</vs-button>
        </div>
      </div>
    </div>
    <br />
    <div class="vx-row">
      <div class="vx-col w-full lg:w-3/12"></div>
      <div class="vx-col w-full">
        <div class="vx-row">
          <div class="vx-col w-full">
            <DxTreeList
              id="employees"
              :data-source="datasource"
              :root-value="-1"
              :expanded-row-keys="expandedRowKeys"
              :show-row-lines="true"
              :show-borders="true"
              :column-auto-width="true"
              key-expr="ID"
              parent-id-expr="Head_ID"
            >
              <DxColumn
                data-field="Title"
                caption="DÖNEM BAŞI"
                width="200px"
                :fixed="true"
              />

              <DxColumn
                caption="AYLIK TOPLAM"
                alignment="center"
                data-field="aylik"
              >
                <DxColumn :caption="caption" alignment="center">
                  <DxColumn data-field="TL" alignment="center" />
                  <DxColumn data-field="EUR" alignment="center" />
                  <DxColumn data-field="USD" alignment="center" />
                  <DxColumn data-field="GBP" alignment="center" />
                  <DxColumn
                    data-field="TL CİNSİNDEN TUTAR"
                    alignment="center"
                  />
                </DxColumn>
              </DxColumn>
              <DxColumn
                caption="AYLIK TOPLAM"
                alignment="center"
                data-field="aylik"
              >
                <DxColumn :caption="caption" alignment="center">
                  <DxColumn data-field="TL" alignment="center" />
                  <DxColumn data-field="EUR" alignment="center" />
                  <DxColumn data-field="USD" alignment="center" />
                  <DxColumn data-field="GBP" alignment="center" />
                  <DxColumn
                    data-field="TL CİNSİNDEN TUTAR"
                    alignment="center"
                  />
                </DxColumn>
              </DxColumn>
              <DxColumn
                caption="AYLIK TOPLAM"
                alignment="center"
                data-field="aylik"
              >
                <DxColumn :caption="caption" alignment="center">
                  <DxColumn data-field="TL" alignment="center" />
                  <DxColumn data-field="EUR" alignment="center" />
                  <DxColumn data-field="USD" alignment="center" />
                  <DxColumn data-field="GBP" alignment="center" />
                  <DxColumn
                    data-field="TL CİNSİNDEN TUTAR"
                    alignment="center"
                  />
                </DxColumn>
              </DxColumn>
              <DxColumn
                caption="AYLIK TOPLAM"
                alignment="center"
                data-field="aylik"
              >
                <DxColumn :caption="caption" alignment="center">
                  <DxColumn data-field="TL" alignment="center" />
                  <DxColumn data-field="EUR" alignment="center" />
                  <DxColumn data-field="USD" alignment="center" />
                  <DxColumn data-field="GBP" alignment="center" />
                  <DxColumn
                    data-field="TL CİNSİNDEN TUTAR"
                    alignment="center"
                  />
                </DxColumn>
              </DxColumn>
            </DxTreeList>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { DxTreeList, DxColumn } from "devextreme-vue/tree-list";
export default {
  components: { DxTreeList, DxColumn },
  data() {
    return {
      caption: "Aylar",
      datasource: [
        {
          ID: 1,
          Head_ID: 0,
          Title: "John Heart",
        },
      ],
    };
  },

  methods: {},
};
</script>


<style >
#employees {
  max-height: 440px;
}
.vr {
  border-left: 3px solid #575757;
  height: 90px;
  position: absolute;
  left: 50%;
}
</style>