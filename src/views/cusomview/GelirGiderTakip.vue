<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full">
        <div>
          <DxDataGrid
            id="gridContainer"
            :data-source="dataSource"
            :allow-column-reordering="true"
            :show-borders="true"
            key-expr="ID"
            @row-inserting="Saving"
            @row-updated="editRecord"
            @row-removed="removeRecord"
          >
            <DxPaging :enabled="true" />
            <DxEditing
              :allow-updating="true"
              :allow-deleting="true"
              :allow-adding="true"
              mode="cell"
            />
            <DxColumn
              :width="125"
              data-field="islemtarihi"
              caption="İşlem Tarihi"
              data-type="date"
              format="dd/MM/yyyy"
              :disabled="true"
            />
            <DxColumn
              data-field="islemturu"
              caption="İşlem Türü"
              :allow-editing="true"
            >
              <DxLookup
                :data-source="islemturleri"
                display-expr="Name"
                value-expr="Name"
              />
            </DxColumn>

            <DxColumn
              data-field="aciklama"
              caption="Açıklama"
              :allow-editing="true"
            />
            <DxColumn data-field="durum" caption="Durumu" :allow-editing="true">
              <DxLookup
                :data-source="durumlar"
                display-expr="Name"
                value-expr="ID"
              />
            </DxColumn>
            <DxColumn
              data-field="tutar"
              caption="Tutar"
              data-type="number"
              format="#,##0"
              :allow-editing="true"
            />
            <DxColumn
              data-field="parabirimi"
              caption="Para birimi"
              :allow-editing="true"
            >
              <DxLookup
                :data-source="parabirimleri"
                display-expr="Name"
                value-expr="ID"
              />
            </DxColumn>
            <DxColumn
              :width="125"
              caption="Vade Tarihi"
              data-field="vadetarihi"
              data-type="date"
              format="dd/MM/yyyy"
              :allow-editing="true"
            />
            <DxColumn
              data-field="detay"
              caption="Detay"
              :allow-editing="true"
            />
          </DxDataGrid>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DxButton from "devextreme-vue/button";
import {
  DxDataGrid,
  DxColumn,
  DxEditing,
  DxPaging,
  DxLookup,
} from "devextreme-vue/data-grid";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";

export default {
  components: {
    DxDataGrid,
    DxColumn,
    DxEditing,
    DxPaging,
    DxButton,
    DxLookup,
    DataSource,
    ArrayStore,
    moment,
  },
  data() {
    return {
      dataSource: new DataSource({
        store: new ArrayStore({
          data: null,
          key: "ID",
        }),
      }),
      odemeRequest: {
        islemtarihi: "",
        aciklama: "",
        islemturu: "",
        vadetarihi: "",
        parabirimi: "",
        durum: "",
        detay: "",
        tutar: 0,
      },
      islemturleri: [
        {
          ID: 1,
          Name: "Gelir",
        },
        {
          ID: 2,
          Name: "Gider",
        },
      ],
      durumlar: [
        {
          ID: "A",
          Name: "Açık",
        },
        {
          ID: "K",
          Name: "Kapalı",
        },
      ],
      parabirimleri: [
        {
          ID: "TL",
          Name: "TL",
        },
        {
          ID: "EUR",
          Name: "EURO",
        },
        {
          ID: "$",
          Name: "DOLAR",
        },
        {
          ID: "GBP",
          Name: "GBP",
        },
      ],

      pageSizes: [5, 10, "all"],
    };
  },

  methods: {
    async Saving(e) {
      console.log(e);
      this.odemeRequest.islemtarihi = moment(new Date()).format("DD/MM/YYYY");
      this.odemeRequest.aciklama = e.data.aciklama;
      this.odemeRequest.islemturu = e.data.islemturu;
      this.odemeRequest.durum = e.data.durum;
      this.odemeRequest.vadetarihi = moment(e.data.vadetarihi).format(
        "DD/MM/YYYY"
      );
      this.odemeRequest.tutar = e.data.tutar;
      this.odemeRequest.parabirimi = e.data.parabirimi;
      this.odemeRequest.detay = e.data.detay;
      this.odemeRequest.reftexT05 = "dolu";
      console.log(this.odemeRequest);

      this.$http
        .post("GelirGider/Create", this.odemeRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Kayıt başarılı.",
            color: "success",
            position: "top-center",
          });
          console.log(response);
        });
    },
    async getData() {
      try {
        // bu kısımda 2 li denetim mevcut GetByRef02 içeri 2 parametre alıyr ref01 ve ref02 kontrolü var
        var response = await this.$http.get("GelirGider/GetAll");
        if (response.status == 200) {
          this.dataSource = new DataSource({
            store: new ArrayStore({
              data: response.data,
              key: "",
            }),
          });
          console.log(response.data);
        } else {
          this.$vs.notify({
            title: "Hata",
            text: response.data,
            color: "danger",
            position: "top-center",
          });
        }
        this.$vs.loading.close();
      } catch (e) {
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Bir sorun oluştu lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async editRecord(e) {
      console.log(e);
      if (e.data.reftexT05 == "") {
        return;
      }
      let newRecordRequest = {
        id: e.data.id,
        islemtarihi: e.data.islemtarihi,
        aciklama: e.data.aciklama,
        islemturu: e.data.islemturu,
        vadetarihi: e.data.vadetarihi,
        parabirimi: e.data.parabirimi,
        durum: e.data.durum,
        detay: e.data.detay,
        tutar: e.data.tutar,
        reftexT05: "dolu",
      };

      this.$http
        .put("GelirGider/Update", newRecordRequest)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Güncellendi.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          window.setTimeout(function () {
            e.component.cancelEditData();
          }, 0);
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    async removeRecord(e) {
      if (e.data.reftexT05 == "") {
        return;
      }
      this.$http
        .delete("GelirGider/Delete?id=" + e.data.id)
        .then((response) => {
          this.$vs.notify({
            title: "Başarılı",
            text: "Silme Başarılı.",
            color: "success",
            position: "top-center",
          });
        })
        .catch((error) => {
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
  },
  created() {
    this.getData();
  },
};
</script>
 
