<template>
  <div>
    <div class="flex justify-center w-full">
      <h3>{{ !type ? "Öneri Listesi" : "Şikayet Listesi" }}</h3>
    </div>
    <div class="flex w-full justify-end">
      <vs-switch color="danger" v-model="type">
        <span slot="on">Öneri</span>
        <span slot="off">Şikayet</span>
      </vs-switch>
    </div>
    <table class="w-full">
      <thead>
        <tr>
          <th>Evrak No</th>
          <th>Tarih</th>
          <th>İsim</th>
          <th>Konu</th>
          <th>Açıklama</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(tr, index) in type ? complaint : suggestion">
          <tr
            :key="index + '0'"
            @click="openCollapse(index, tr.EVRAKNO)"
            class="cursor-pointer"
          >
            <td>{{ tr.EVRAKNO }}</td>
            <td>{{ tr.TARIH }}</td>
            <td>{{ tr.NAME }}</td>
            <td>{{ tr.KONU }}</td>
            <td>{{ tr.ACIKLAMA }}</td>
          </tr>

          <tr :key="index + '1'">
            <td colspan="6" style="padding: 0px">
              <transition name="collapse" :key="index">
                <div
                  class="p-3 overflow-hidden vs-con-loading__container"
                  style="
                    background-color: aliceblue;
                    box-shadow: inset 0px 7px 6px 0px #00000026;
                  "
                  v-show="collapse == index + '0'"
                  id="div-with-loading"
                >
                  <!-- Radio Butonlar -->
                  <div class="flex w-full justify-evenly my-8">
                    <vs-radio
                      color="dark"
                      v-model="tr.UYGULAMA"
                      :vs-name="'radios' + index"
                      vs-value="T"
                      @change="handleChange"
                    >
                      Tanımsız
                    </vs-radio>
                    <vs-radio
                      color="success"
                      v-model="tr.UYGULAMA"
                      :vs-name="'radios' + index"
                      vs-value="E"
                      @change="handleChange"
                    >
                      Uygulanabilir
                    </vs-radio>
                    <vs-radio
                      color="danger"
                      v-model="tr.UYGULAMA"
                      :vs-name="'radios' + index"
                      vs-value="H"
                      @change="handleChange"
                    >
                      Uygulanamaz
                    </vs-radio>
                  </div>
                  <!-- Aksiyon Ekle Butonu -->
                  <transition name="collapse">
                    <div
                      class="w-full flex justify-center"
                      v-if="tr.UYGULAMA == 'E'"
                    >
                      <vs-button
                        color="danger"
                        type="gradient"
                        icon-pack="feather"
                        icon="icon-activity"
                        size="small"
                        @click="addAction(tr.EVRAKNO)"
                      >
                        Aksiyon Ekle
                      </vs-button>
                    </div>
                  </transition>
                  <!-- Aksiyonlar -->

                  <div
                    class="w-full flex flex-col"
                    v-if="tr.SATIRLAR && tr.SATIRLAR.length"
                  >
                    <div
                      v-for="(action, actionIndex) in tr.SATIRLAR"
                      :key="actionIndex"
                      class="flex gap-x-3 mt-8 px-3"
                    >
                      <div class="flex w-5/6 flex-col">
                        <div class="flex gap-x-2 items-center">
                          <vs-select
                            placeholder="Seç"
                            multiple
                            autocomplete
                            label="Kişiye Ata "
                            v-model="action.ATANAN_KISILER"
                            class="mb-2"
                          >
                            <vs-select-item
                              :key="index"
                              :value="item.d7K_ID.toString()"
                              :text="item.fullName"
                              v-for="(item, index) in users"
                            />
                          </vs-select>
                          <vs-input
                            label-placeholder="BÜTÇE"
                            v-model="action.BUTCE"
                            class="w-1/5"
                          />
                        </div>
                        <vs-textarea
                          v-model="action.AKSIYON"
                          label="Alınacak SATIRLAR"
                          height="70px"
                          class="bg-white"
                        />
                      </div>
                      <div class="flex flex-col">
                        <span style="font-size: calc(10px + 0.3vw)"
                          >Mail Olarak Gönder</span
                        >
                        <vs-switch
                          v-model="action.mail"
                          vs-icon-off="mail"
                          vs-icon-on="done"
                          color="success"
                          style="min-width: 70px"
                        />
                        <vs-button
                          color="danger"
                          type="gradient"
                          icon="delete"
                          class="my-2"
                          @click="deleteAction(actionIndex, tr.EVRAKNO)"
                        ></vs-button>
                      </div>
                    </div>
                  </div>
                  <!-- Kaydet Butonu -->
                  <div class="flex w-full justify-end">
                    <vs-button
                      color="success"
                      type="border"
                      @click="saveData(tr.EVRAKNO)"
                      >Kaydet</vs-button
                    >
                  </div>
                </div>
              </transition>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      type: false,
      suggestion: [],
      complaint: [],
      collapse: null,
      action: [],
      loading: true,
    };
  },
  async created() {
    await this.$store.dispatch("sikayetVeOneriStore/fetchSuggestion");
    await this.$store.dispatch("sikayetVeOneriStore/fetchComplaint");
    this.suggestion = JSON.parse(JSON.stringify(this.suggestionList));
    this.complaint = JSON.parse(JSON.stringify(this.complaintList));
    await this.$store.dispatch("musteriYonetimiStore/getAllUsers");
  },
  computed: {
    ...mapGetters("sikayetVeOneriStore", {
      suggestionList: "getSuggestionList",
      complaintList: "getComplaintList",
    }),
    ...mapGetters("musteriYonetimiStore", {
      users: "getUsers",
    }),
  },
  methods: {
    showNotification(val) {
      this.$vs.notify(val);
    },
    autoCompleteFunc() {},
    deleteAction(actionIndex, evrakNo) {
      if (!this.type) {
        const suggestion = this.suggestion.find(
          (sgs) => sgs.EVRAKNO === evrakNo
        );
        suggestion.SATIRLAR.splice(actionIndex, 1);
      } else {
        const complaint = this.complaint.find((sgs) => sgs.EVRAKNO === evrakNo);
        complaint.SATIRLAR.splice(actionIndex, 1);
      }
    },
    saveData(evrakNo) {
      if (!this.type) {
        const suggestion = this.suggestion.find(
          (sgs) => sgs.EVRAKNO === evrakNo
        );
        if (
          suggestion.SATIRLAR &&
          suggestion.SATIRLAR.find(
            (act) => act.AKSIYON == "" || act.AKSIYON.length == 0
          )
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Lütfen Tüm Aksiyonları Doldurun",
            color: "danger",
            position: "bottom-center",
          });
        } else {
          this.$store
            .dispatch("sikayetVeOneriStore/updateDoc", suggestion)
            .then((response) => {
              console.log(response);
              this.showNotification(response);
            })
            .catch((error) => {
              this.showNotification(error);
              this.$vs.notify(error);
            });
        }
      } else {
        const complaint = this.complaint.find((sgs) => sgs.EVRAKNO === evrakNo);
        if (
          complaint.SATIRLAR &&
          complaint.SATIRLAR.find(
            (act) => act.AKSIYON == "" || act.AKSIYON.length == 0
          )
        ) {
          this.$vs.notify({
            title: "Hata",
            text: "Lütfen Tüm Aksiyonları Doldurun",
            color: "danger",
            position: "bottom-center",
          });
        } else {
          this.$store
            .dispatch("sikayetVeOneriStore/updateDoc", complaint)
            .then((response) => {
              console.log(response);
              this.showNotification(response);
            })
            .catch((error) => {
              this.showNotification(error);
            });
        }
      }
    },
    addAction(evrakNo) {
      if (!this.type) {
        const suggestion = this.suggestion.find(
          (sgs) => sgs.EVRAKNO === evrakNo
        );

        if (suggestion) {
          if (!suggestion.SATIRLAR) {
            this.$set(suggestion, "SATIRLAR", [
              {
                TRNUM: "",
                mail: false,
                AKSIYON: "",
                ATANAN_KISILER: [],
                BUTCE: 0,
                TERMIN: "",
              },
            ]);
          } else {
            this.$set(suggestion.SATIRLAR, suggestion.SATIRLAR.length, {
              TRNUM: "",
              mail: false,
              AKSIYON: "",
              ATANAN_KISILER: [],
              BUTCE: 0,
              TERMIN: "",
            });
          }
        }
      } else {
        const complaint = this.complaint.find((sgs) => sgs.EVRAKNO === evrakNo);

        if (complaint) {
          if (!complaint.SATIRLAR) {
            this.$set(complaint, "SATIRLAR", [
              {
                TRNUM: "",
                mail: false,
                AKSIYON: "",
                ATANAN_KISILER: [],
                BUTCE: 0,
                TERMIN: "",
              },
            ]);
          } else {
            this.$set(complaint.SATIRLAR, complaint.SATIRLAR.length, {
              TRNUM: "",
              mail: false,
              AKSIYON: "",
              ATANAN_KISILER: [],
              BUTCE: 0,
              TERMIN: "",
            });
          }
        }
      }
    },
    async openCollapse(index, evrakNo) {
      if (this.collapse) {
        if (this.collapse == index.toString() + "0") {
          this.collapse = null;
        } else {
          this.collapse = index.toString() + "0";
          this.getAct(evrakNo);
        }
      } else {
        this.collapse = index.toString() + "0";
        this.getAct(evrakNo);
      }
    },
    async getAct(evrakNo) {
      this.$vs.loading({
        container: "#div-with-loading",
        scale: 1,
      });
      await this.$store
        .dispatch("sikayetVeOneriStore/fetchAction", evrakNo)
        .then((response) => {
          if (response.length > 0) {
            response.forEach((element) => {
              if (element.ATANAN_KISILER.includes(",")) {
                element.ATANAN_KISILER = element.ATANAN_KISILER.split(",");
              } else {
                element.ATANAN_KISILER = [element.ATANAN_KISILER];
              }
            });

            if (!this.type) {
              const suggestion = this.suggestion.find((sgs) => {
                return sgs.EVRAKNO == evrakNo;
              });
              if (suggestion) {
                this.$set(suggestion, "SATIRLAR", response);
              }
            } else {
              const complaint = this.complaint.find((sgs) => {
                return sgs.EVRAKNO == evrakNo;
              });
              if (complaint) {
                this.$set(complaint, "SATIRLAR", response);
              }
            }
          }
          setTimeout(() => {
            this.$vs.loading.close("#div-with-loading > .con-vs-loading");
          }, 400);
        })
        .catch((error) => {
          console.log(error);
          this.$vs.loading.close("#div-with-loading > .con-vs-loading");
        });
    },
    handleChange() {
      this.$forceUpdate();
    },
  },
  watch: {
    type() {
      this.collapse = null;
    },
  },
};
</script>
<style scoped>
.collapse-enter,
.collapse-leave-to {
  max-height: 0px;
}
.collapse-enter-to,
.collapse-leave {
  max-height: 1000px;
}
.collapse-enter-active {
  transition: all ease 1s;
}
.collapse-leave-active {
  transition: all 0.1s;
}
th,
td {
  padding: 1em;
}
table {
  border-collapse: collapse;
}
tr {
  border-bottom: 1pt solid #00000026;
}
</style>
