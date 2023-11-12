<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-1/12">
        <vs-button class="w-full" color="success" @click="listele()">Yenile</vs-button>
      </div>
      <div class="vx-col w-full lg:w-11/12"></div>
    </div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <DxDataGrid
          :show-borders="true"
          :data-source="dataSource"
          :remote-operations="true"
          height="650px"
          @row-inserted="newRecord"
          @row-updated="editRecord"
          @row-removed="removeRecord"
        >
          <DxPaging :page-size="10" />
          <DxPager
            :visible="true"
            :allowed-page-sizes="pageSizes"
            display-mode="full"
            :show-page-size-selector="true"
            :show-info="true"
            :show-navigation-buttons="true"
          />
          <DxColumn data-field="EVRAKNO" caption="Evrak No" :allow-editing="false" />
          <DxColumn data-field="KULLANICIKODU" caption="Kullanıcı">
            <DxLookup :data-source="users" value-expr="KULLANICIKODU" display-expr="ADSOYAD" />
            <DxRequiredRule />
          </DxColumn>
          <DxColumn data-field="AVANSMIKTAR" caption="Avans Miktarı" data-type="number">
            <DxRequiredRule />
          </DxColumn>
          <DxColumn data-field="PARABIRIMI" caption="Para Birimi">
            <DxLookup :data-source="priceUnits" value-expr="text" display-expr="text" />
            <DxRequiredRule />
          </DxColumn>

          <DxColumn
            data-field="AVANSTARIH"
            caption="Avans Alış Tarihi"
            data-type="date"
            format="yyyy/MM/dd"
          >
            <DxRequiredRule />
          </DxColumn>
          <DxColumn
            data-field="AVANSKAPAMATARIH"
            caption="Avans Kapatma Tarihi"
            data-type="date"
            format="yyyy/MM/dd"
          >
            <DxRequiredRule />
          </DxColumn>

          <DxColumn data-field="ACIKLAMA" caption="Açıklama">
            <DxFormItem :col-span="1" :editor-options="{ height: 100 }" editor-type="dxTextArea" />
          </DxColumn>
          <DxColumn data-field="ACIKKAPALI" caption="Avans Aktif/Pasif">
            <DxLookup :data-source="acikkapali" value-expr="id" display-expr="text" />
            <DxRequiredRule />
          </DxColumn>
          <DxFilterRow :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxEditing
            :allow-adding="true"
            :allow-updating="true"
            :allow-deleting="true"
            mode="form"
          />
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxPager,
  DxFormItem,
  DxEditing,
  DxFilterRow,
  DxHeaderFilter,
  DxLookup,
  DxRequiredRule
} from "devextreme-vue/data-grid";
import "devextreme-vue/text-area";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import notify from "devextreme/ui/notify";
export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxEditing,
    DxPaging,
    DxPager,
    DxFilterRow,
    DxFormItem,
    DxHeaderFilter,
    DxLookup,
    notify,
    DxRequiredRule
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      }),
      pageSizes: [50, 100, "all"],
      users: [],
      priceUnits: [{ text: "TL" }, { text: "USD" }, { text: "EUR" }],
      acikkapali: [
        { id: "1", text: "Açık" },
        { id: "0", text: "Kapalı" }
      ]
    };
  },

  async created() {
    await this.kullaniciGetir();
    await this.listele();
  },
  methods: {
    async removeRecord(e) {
      var satir = e.data;
      if (satir.EVRAKNO != "" || satir.EVRAKNO != null) {
        var kriterler2 = {
          ModulName: "IDFXINTY",
          DocNo: satir.EVRAKNO
        };
        var request = {
          FunctionName: "EvrakSil",
          MacroName: "D7KSUP010",
          JsonParams: JSON.stringify(kriterler2)
        };
        this.$vs.loading();
        try {
          var response0 = await this.$http.post(
            "Com/MacroRunnerWithAuth",
            request
          );

          if (response0.succeeded == false) {
            this.$vs.loading.close();
            this.$vs.dialog({
              color: "danger",
              title: "Hata",
              text: response0.message,
              acceptText: "Kapat",
              accept: null
            });
            await this.listele();

            return;
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Başarılı",
              text: "İşlem Başarılı.",
              color: "success",
              position: "top-center"
            });
          }
        } catch {
          this.$vs.loading.close();
          await this.listele();
          this.$vs.dialog({
            color: "danger",
            title: "Hata",
            text: "bir sorun oluştu lütfen tekrar deneyin.!",
            acceptText: "Kapat",
            accept: null
          });
        }
      }
    },
    async editRecord(e) {
      this.$vs.loading();
      var satir = e.data;
      const reqItem = {
        EVRAKNO: satir.EVRAKNO,
        AP10: satir.ACIKKAPALI,
        ITEM_NOTE: satir.ACIKLAMA,
        GROUP_CODE_04: satir.PARABIRIMI,
        REFNUM01: satir.AVANSMIKTAR,
        REFDATE01: satir.AVANSTARIH,
        REFDATE02: satir.AVANSKAPAMATARIH,
        REFTEXT01: satir.KULLANICIKODU
      };
      var jsonconvert = JSON.stringify(reqItem);

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "AvansKaydetGuncelle"
      };
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);

      if (response0.succeeded == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
      } else {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Başarılı",
          text: "İşlem Başarılı.",
          color: "success",
          position: "top-center"
        });
      }
    },
    async newRecord(e) {
      var satir = e.data;

      const reqItem = {
        EVRAKNO: satir.ID,
        AP10: satir.ACIKKAPALI,
        ITEM_NOTE: satir.ACIKLAMA == null ? "" : satir.ACIKLAMA,
        GROUP_CODE_04: satir.PARABIRIMI,
        REFNUM01: satir.AVANSMIKTAR,
        REFDATE01: satir.AVANSTARIH,
        REFDATE02: satir.AVANSKAPAMATARIH,
        REFTEXT01: satir.KULLANICIKODU
      };

      var jsonconvert = JSON.stringify(reqItem);
      this.$vs.loading();

      var request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: jsonconvert,
        MacroKey: "AvansKaydetGuncelle"
      };
      var response0 = await this.$http.post("Com/RunMacroWithAuth", request);

      if (response0.succeeded == false) {
        this.$vs.loading.close();
        this.$vs.dialog({
          color: "danger",
          title: "Hata",
          text: response0.message,
          acceptText: "Kapat",
          accept: null
        });
      } else {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Başarılı",
          text: "İşlem Başarılı.",
          color: "success",
          position: "top-center"
        });
        var cevap = JSON.parse(response0.data.data);
        this.dataSource.store()._array.forEach(s => {
          if (s.ID == satir.ID) {
            s.EVRAKNO = cevap.data;
          }
        });
        this.dataSource.reload();
      }
    },
    async listele() {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID"
        })
      });

      this.kriterler1 = {
        queryKey: "AvansFormuGetirLogo"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          this.$vs.loading.close();
          if (response.status == 200) {
            var satirlar = JSON.parse(response.data.data.dataJson);

            satirlar.forEach(or => {
              this.dataSource
                .store()
                .insert(or)
                .then(() => this.dataSource.reload());
            });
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
    async kullaniciGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "AvansFormuLogoKullanıcıGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.users = JSON.parse(response.data.data.dataJson);

      this.$vs.loading.close();
    }
  },
  mounted() {}
};
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/pages/profile.scss";
</style>
