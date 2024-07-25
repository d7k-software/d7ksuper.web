<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          class="w-full"
          style="float: right !important"
          @click="hammaddeAdd()"
        >Hammadde Ekle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
    </div>
    <div class="vx-row mt-2">
      <div class="vx-col w-full lg:w-2/12">
        <div class="vx-row">
          <div class="vx-col w-full">
            <vs-select class="w-full" autocomplete label="Hammadde" v-model="maliyet.hammadde">
              <vs-select-item
                :key="index"
                :value="item.HAMMADDE"
                :text="item.HAMMADDE"
                v-for="(item, index) in hammaddeler"
              />
            </vs-select>
          </div>
        </div>

        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="maliyet.kdvOrani"
              style="color:red"
              label="KDV Oranı (%)"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              type="number"
              v-model="maliyet.hammaddeFiyatKdvli"
              style="color:red"
              label="Hammadde Fiyatı KDV'li (USD)"
            ></vs-input>
          </div>
        </div>
        <div class="vx-row mt-2">
          <div class="vx-col w-full">
            <vs-input
              class="w-full"
              disabled
              v-model="hammaddeFiyatKdvsiz"
              style="color:black"
              label="Hammadde Fiyatı KDV'siz (USD)"
            ></vs-input>
          </div>
        </div>
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div class="vx-col w-full lg:w-2/12"></div>
    </div>
    <vs-popup class="holamundo" title="Hesabı Kaydet" :active.sync="hammaddeAddPopup">
      <div class="vx-row">
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            v-model="maliyet.hammadde"
            style="color:red"
            label="Hammadde Adı"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="maliyet.hammaddeFiyatKdvli"
            style="color:red"
            label="Hammadde Fiyatı KDV'li (USD)"
          ></vs-input>
        </div>
        <div class="vx-col w-full lg:w-4/12">
          <vs-input
            class="w-full"
            type="number"
            v-model="maliyet.kdvOrani"
            style="color:red"
            label="KDV Oranı (%)"
          ></vs-input>
        </div>
      </div>
      <div class="vx-row mt-6">
        <div class="vx-col w-full lg:w-3/12"></div>
        <div class="vx-col w-full lg:w-6/12">
          <vs-button
            color="success"
            class="w-full"
            style="float: right !important"
            @click="evrakKaydet()"
          >Kaydet</vs-button>
        </div>
        <div class="vx-col w-full lg:w-3/12"></div>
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
  DxItem
} from "devextreme-vue/data-grid";
import moment from "moment";
import notify from "devextreme/ui/notify";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
export default {
  props: ["url", "comp"],
  components: {
    DataSource,
    ArrayStore,
    moment,
    notify,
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
    DxItem
  },
  data() {
    return {
      ListSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      hammaddeAddPopup: false,
      hammaddeler: [],
      maliyet: {
        hammadde: "",
        hammaddeFiyatKdvli: 0,
        kdvOrani: 0
      }
    };
  },
  computed: {
    hammaddeFiyatKdvsiz() {
      var total =
        (Number(this.maliyet.hammaddeFiyatKdvli) *
          Number(this.maliyet.kdvOrani)) /
        100;
      total = Number(this.maliyet.hammaddeFiyatKdvli) - Number(total);

      var formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      var formattedTotal = formatter.format(total);
      if (formattedTotal == "NaN") {
        formattedTotal = 0;
      }
      return formattedTotal;
    }
  },
  created() {
    this.hammaddeGetir();
  },
  methods: {
    async hammaddeAdd() {
      this.maliyet.hammadde = "";
      this.maliyet.hammaddeFiyatKdvli = 0;
      this.maliyet.kdvOrani = 0;
      this.hammaddeAddPopup = true;
    },
    async evrakKaydet() {
      if (this.maliyet.hammadde == null || this.maliyet.hammadde == "") {
        notify("Hammadde alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.maliyet.hammaddeFiyatKdvli == null ||
        this.maliyet.hammaddeFiyatKdvli == "" ||
        this.maliyet.hammaddeFiyatKdvli == 0
      ) {
        notify("Fiyat alanı boş olamaz..!", "error", 2000);
        return;
      }
      if (
        this.maliyet.kdvOrani == null ||
        this.maliyet.kdvOrani == "" ||
        this.maliyet.kdvOrani == 0
      ) {
        notify("KDV alanı boş olamaz..!", "error", 2000);
        return;
      }
      this.$vs.loading();
      var json = {
        HAMMADDE: this.maliyet.hammadde,
        HAMMADDEFIYATKDVLI: parseFloat(this.maliyet.hammaddeFiyatKdvli),
        KDVORANI: parseFloat(this.maliyet.kdvOrani)
      };
      var jsonconvert = JSON.stringify(json);
      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "PlastikMaliyetHammaddeKayitOlustur"
      };

      try {
        await this.$http
          .post("Com/RunMacroWithAuth", request)
          .then(response => {
            if (response.status == 200) {
              if (response.data.succeeded == false) {
                this.$vs.loading.close();
                this.$vs.dialog({
                  color: "danger",
                  title: "Makro Hatası",
                  text: response.data.message,
                  acceptText: "Kapat",
                  accept: null
                });
                return;
              } else {
                var cevap = JSON.parse(response.data.data);
                this.hammaddeAddPopup = false;
                this.$vs.loading.close();
                this.$vs.notify({
                  color: "success",
                  title: "Başarılı",
                  text: "İşlem Başarılı"
                });
              }
            } else {
              console.log(response);
              // Api dönüş hatasına bakıcam
              this.$vs.loading.close();
              this.$vs.dialog({
                color: "danger",
                title: "Api Hatası",
                text: response.data.message,
                position: "top-center"
              });
            }
          });
      } catch {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Web Hatası",
          text:
            "Web tarafın bir sorun oluştu sistem yöneticiniz ile görüşünüz.!",
          acceptText: "Kapat",
          accept: null
        });
      }
    },
    async hammaddeGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "PlastikMaliyetHammaddeleriGetir"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);
            this.hammaddeler = satirlar;
            this.$vs.loading.close();
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    formatCurrency(value) {
      const formatter = new Intl.NumberFormat("tr-TR", {
        style: "decimal",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      return formatter.format(value);
    }
  }
};
</script>

<style>
</style>