
<template lang="html">
  <div id="data-list-list-view">
    <vs-table
      :data="getTicketRatingQuestion"
      ref=table
    >
    <div
        slot="header"
        class="w-full"
      >
          <vs-button @click="addNew" class="w-full mb-5" color="danger" type="gradient" icon-pack="feather" icon="icon-plus-circle" icon-after>Değerlendirme Ekle</vs-button>
      </div>

      <template slot="thead">
        <vs-th>Değerlendirme Sorusu</vs-th>
        <vs-th>Açıklama</vs-th>
        <vs-th>Eylem</vs-th>
      </template>
      <template slot-scope="{ data }">
  <vs-tr :data="tr" :key="indextr" v-for="(tr, indextr) in data">
    <vs-td :data="tr.question"> {{ tr.question }} </vs-td>
    <vs-td :data="tr.description"> {{ tr.description }} </vs-td
    ><vs-td class="whitespace-no-wrap" :data="tr.id">
      <feather-icon
        icon="EditIcon"
        svgClasses="w-5 h-5 hover:text-primary stroke-current"
        @click="editRating(tr.id)"
      />
      <feather-icon
        icon="TrashIcon"
        svgClasses="w-5 h-5 hover:text-danger stroke-current"
        class="ml-2"
        @click="deleteQuestion(tr.id)"
      />
    </vs-td>
  </vs-tr>
</template>
    </vs-table>

    <vs-popup class="holamundo" :title="popUpActionType=='add'?'Yeni Değerlendirme Ekle':'Değerlendirmeyi Güncelle'" :active.sync="popupActive">
      <vx-input-group class="mb-base">
        <template slot="prepend">
          <div class="prepend-text bg-primary" style="min-width: 200px">
            <span>Değerlendirme Sorusu</span>
          </div>
        </template>
        <vs-input v-model="question" />
      </vx-input-group>
      <vx-input-group class="mb-base">
        <template slot="prepend">
          <div class="prepend-text bg-primary" style="min-width: 200px">
            <span>Açıklama</span>
          </div>
        </template>
        <vs-input v-model="description" />
      </vx-input-group>
      <vs-button @click="popUpAction" color="primary" class="w-full" type="border">{{popUpActionType=='add'?'Ekle':'Güncelle'}}</vs-button>
    </vs-popup>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import notify from "devextreme/ui/notify";
export default {
  data() {
    return {
      editId: null,
      popUpActionType: "",
      question: "",
      description: "",
      popupActive: false,
      selected: [],
    };
  },
  methods: {
    deleteQuestion(id) {
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Değerlendirme Silinecek",
        text: `Emin misiniz?`,
        accept: async () => {
          this.$store
            .dispatch("temsilciDegerlendirmeStore/deleteQuestion", id)
            .then((response) => {
              notify("Değerlendirme Başarıyla Kaldırıldı", "success", 2000);
            })
            .catch((error) => {
              console.error("Error fetching data:", error);
              reject(error);
            });
        },
        acceptText: "Sil",
      });
    },
    async editRating(id) {
      this.editId = null;
      this.popUpActionType = "edit";
      this.popupActive = true;
      this.$store
        .dispatch("temsilciDegerlendirmeStore/getRating", id)
        .then((response) => {
          console.log(response);
          this.description = response.description;
          this.question = response.question;
          this.editId = response.id;
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    },
    async addNew() {
      this.question = "";
      this.description = "";
      this.popUpActionType = "add";
      if (
        this.getRatingTemplates.find((rating) => rating.caption == "Ticket")
      ) {
      } else {
        await this.$store.dispatch(
          "temsilciDegerlendirmeStore/addRatingTemplates",
          this.getMyUser.id
        );
      }
      this.popupActive = true;
    },
    async popUpAction() {
      if (this.question !== null && this.description) {
        if (this.popUpActionType == "add") {
          try {
            this.$store.dispatch("temsilciDegerlendirmeStore/addQuestion", {
              question: this.question,
              description: this.description,
            });
            this.question = "";
            this.description = "";
            notify("Başarıyla Eklendi", "success", 1000);
          } catch (error) {
            console.error(error);
            notify("Bir Hata Oluştu", "error", 1000);
          }
        } else if (this.popUpActionType == "edit") {
          try {
            this.$store.dispatch("temsilciDegerlendirmeStore/updateQuestion", {
              editId: this.editId,
              question: this.question,
              description: this.description,
            });
            this.editId = null;
            this.question = "";
            this.description = "";
            this.popupActive = false;
            notify("Başarıyla Güncellendi", "success", 1000);
          } catch (error) {
            console.error(error);
            notify("Bir Hata Oluştu", "error", 1000);
          }
        }
      } else {
        notify("Lütfen Gerekli Alanları Doldurunuz.", "error", 1000);
      }
    },
  },
  async created() {
    await this.$store.dispatch(
      "temsilciDegerlendirmeStore/getAllRatingTemplates"
    );
    if (this.getRatingTemplates.find((rating) => rating.caption == "Ticket")) {
      this.$store.dispatch("temsilciDegerlendirmeStore/getRatingQuestions");
    }
  },
  computed: {
    ...mapGetters("temsilciDegerlendirmeStore", [
      "getRatingTemplates",
      "getTicketRatingQuestion",
    ]),
    ...mapGetters("signalRStore", ["getMyUser"]),
  },
};
</script>
<style lang="scss" scoped>
.vs-popup::-webkit-scrollbar {
  display: none;
}
#data-list-list-view {
  .vs-con-table {
    /*
      Below media-queries is fix for responsiveness of action buttons
      Note: If you change action buttons or layout of this page, Please remove below style
    */
    @media (max-width: 689px) {
      .vs-table--search {
        margin-left: 0;
        max-width: unset;
        width: 100%;

        .vs-table--search-input {
          width: 100%;
        }
      }
    }

    @media (max-width: 461px) {
      .items-per-page-handler {
        display: none;
      }
    }

    @media (max-width: 341px) {
      .data-list-btn-container {
        width: 100%;

        .dd-actions,
        .btn-add-new {
          width: 100%;
          margin-right: 0 !important;
        }
      }
    }

    .product-name {
      max-width: 23rem;
    }

    .vs-table--header {
      display: flex;
      flex-wrap: wrap;
      margin-left: 1.5rem;
      margin-right: 1.5rem;
      > span {
        display: flex;
        flex-grow: 1;
      }

      .vs-table--search {
        padding-top: 0;

        .vs-table--search-input {
          padding: 0.9rem 2.5rem;
          font-size: 1rem;

          & + i {
            left: 1rem;
          }

          &:focus + i {
            left: 1rem;
          }
        }
      }
    }

    .vs-table {
      border-collapse: separate;
      border-spacing: 0 1.3rem;
      padding: 0 1rem;

      tr {
        box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.05);
        td {
          padding: 20px;
          &:first-child {
            border-top-left-radius: 0.5rem;
            border-bottom-left-radius: 0.5rem;
          }
          &:last-child {
            border-top-right-radius: 0.5rem;
            border-bottom-right-radius: 0.5rem;
          }
          .fullName {
            display: flex;
            align-items: center;
            column-gap: 5px;
          }
        }
        td.td-check {
          padding: 20px !important;
        }
      }
    }

    .vs-table--thead {
      th {
        padding-top: 0;
        padding-bottom: 0;

        .vs-table-text {
          font-weight: 600;
        }
      }
      th.td-check {
        padding: 0 15px !important;
      }
      tr {
        background: none;
        box-shadow: none;
      }
    }

    .vs-table--pagination {
      justify-content: center;
    }
  }
}
</style>

