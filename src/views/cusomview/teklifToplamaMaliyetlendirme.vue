<template>
  <vx-card style="min-height: 77vh;" class="z-0">
    <div>
      <vs-tabs alignment="fixed" v-model="activeTab" class="no-click-tabs">
        <vs-tab label="Müşteri İletişim Bilgileri">
          <form-wizard color="rgba(var(--vs-primary), 1)" errorColor="rgba(var(--vs-danger), 1)" :title="null"
            :subtitle="null" finishButtonText="Kaydet" nextButtonText="İleri" backButtonText="Geri" step-size="xs"
            style="min-height: 60vh;background-color: #f2f2f2;">
            <tab-content title="Müşteri Bilgileri" class="mb-5 min-h-max" icon="feather icon-user"
              :before-change="validateStep1">
              <!-- tab 1 content -->
              <form data-vv-scope="step-1" autocomplete="off">
                <div id="step-1-loading" class="vs-con-loading__container">
                  <div class="flex flex-col w-full justify-center items-center gap-y-4">
                    <div class="flex w-1/2 flex-col" v-if="!isEdit">
                      <label>Yeni Müşteri Ekle</label>
                      <vs-switch v-model="cariType" />
                    </div>
                    <div class="flex w-full flex-col" v-else>
                      <vs-button color="dark" type="filled" @click="isEdit = false">Geri Dön</vs-button>
                    </div>
                    <div class="flex w-1/2 flex-col" v-if="shouldDisplay">
                      <div class="w-full flex flex-row items-end gap-x-2">
                        <vs-select @input-change="search" ref="mySelect" class="w-full" label="Müşteri Seç"
                          v-model="selectedCustomers" autocomplete v-validate="'required'" name="company_select">
                          <div :key="index" v-for="item, index in getCustomers">
                            <vs-select-group :title="item.title" v-if="item.group">
                              <vs-select-item :key="index" :value="item" :text="item.AD"
                                v-for="item, index in item.group" />
                            </vs-select-group>
                          </div>
                        </vs-select>
                        <vs-button color="warning" type="filled" icon="edit"
                          v-if="selectedCustomers && selectedCustomers.TIP == 'Potansiyel'"
                          @click="edit">Düzenle</vs-button>
                      </div>

                      <span class="text-danger">{{ validateErrors.company_select }}</span>
                    </div>
                    <div class="flex w-full gap-x-8 flex-row" v-else>
                      <div class="w-1/2 gap-y-2 px-8">
                        <div>
                          <vs-input label="Müşteri Adı" v-model="selected.companyName" class="w-full"
                            name="company_name" v-validate="'required|max:100|min:3'" />
                          <span class="text-danger">{{ validateErrors.company_name }}</span>
                        </div>
                        <div>
                          <vs-input label="E-mail" v-model="selected.email" class="w-full" name="email"
                            v-validate="'required|max:50|email'" />
                          <span class="text-danger">{{ validateErrors.email }}</span>
                        </div>
                        <div class="mt-5 ">
                          <vs-select class="w-full" label="Para Birimi" v-model="selected.priceUnits" autocomplete
                            name="price" v-validate="'required'">
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                              v-for="item, index in getParaBirimleri" />
                          </vs-select>
                          <span class="text-danger">{{ validateErrors.price }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-select class="w-full" v-validate="'required'" label="Vade Seç" v-model="selected.vade"
                            name="vade" autocomplete>
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                              v-for="item, index in getVade" />
                          </vs-select>
                          <span class="text-danger">{{ validateErrors.vade }}</span>
                        </div>
                        <div class="">
                          <vs-input label="Vergi No" v-model="selected.vergiNo" class="w-full" name="vergi_no"
                            type="number" v-validate="'required|min:10|max:10|numeric'" />
                          <span class="text-danger">{{ validateErrors.vergi_no }}</span>
                        </div>
                      </div>
                      <div class="w-1/2 gap-y-2 px-8">
                        <div class="">
                          <vs-input label="Telefon Numarası" v-model="selected.phoneNumber" class="w-full"
                            name="phone_number" type="number" v-validate="'required|phone_rule'" />
                          <span class="text-danger">{{ validateErrors.phone_number }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-textarea counter="50" class="bg-white" label="Adres 1" name="adres1"
                            :counter-danger.sync="counterDanger" v-model="selected.adres1"
                            v-validate="'required|max:50'" />
                          <span class="text-danger">{{ validateErrors.adres1 }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-textarea counter="50" class="bg-white" label="Adres 2" name="adres2"
                            :counter-danger.sync="counterDanger" v-model="selected.adres2" />
                        </div>
                        <div class="mt-5">
                          <vs-textarea counter="50" class="bg-white" label="Adres 3" name="adres3"
                            :counter-danger.sync="counterDanger" v-model="selected.adres3" />
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </tab-content>

            <!-- tab 2 content -->
            <tab-content title="İletişim Bilgileri" class="mb-5" icon="feather icon-phone"
              :before-change="validateStep2">
              <form data-vv-scope="step-2">
                <div id="step-2-loading" class="vs-con-loading__container">

                  <div class="flex flex-col w-full justify-center items-center gap-y-4">
                    <!-- <div class="flex w-1/2 flex-col">
                  <label>Kontakt Seç / Kontakt Ekle</label>
                  <vs-switch v-model="contactType" />
                </div> -->
                    <div class="flex w-1/2 flex-col" v-if="!contactType">
                      <vs-button class="w-full" @click="contactType = true">Kontakt Ekle</vs-button>
                    </div>
                    <div class="flex w-1/2" v-else>
                      <vs-button class="w-full" color="dark" type="filled" icon-pack="feather" icon="icon-x"
                        @click="contactType = false">Kontakt
                        Seç
                      </vs-button>
                    </div>
                    <div class="flex w-1/2 flex-col" v-if="!contactType">
                      <vs-select name="selected_contact" v-model="selectedContact" class="w-full select-large"
                        label="Kontakt Seç" autocomplete v-validate="'required'">
                        <vs-select-item :key="index + 'cari'" :value="item.EVRAKNO" :text="item.AD_SOYAD"
                          v-for="(item, index) in getContacts" class="w-full" />
                      </vs-select>
                      <span class="text-danger">{{ validateErrors.selected_contact }}</span>
                    </div>
                    <div class="flex w-1/2 flex-col" v-else>
                      <div>
                        <div>
                          <vs-input label="Ad Soyad" v-model="contact.fullName" class="w-full" name="fullName"
                            v-validate="'required|max:100'" />
                          <span class="text-danger">{{ validateErrors.fullName }}</span>
                        </div>
                        <div>
                          <vs-input label="E-mail" v-model="contact.email" class="w-full" name="contactEmail"
                            v-validate="'required|max:50|email'" />
                          <span class="text-danger">{{ validateErrors.contactEmail }}</span>
                        </div>
                        <div class="">
                          <vs-input label="Telefon Numarası" v-model="contact.phoneNumber" class="w-full"
                            name="contactPhoneNumber" type="number" v-validate="'required|phone_rule'" />
                          <span class="text-danger">{{ validateErrors.contactPhoneNumber }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </tab-content>

            <!-- tab 3 content -->
            <tab-content title="Adres Bilgileri" class="mb-5" icon="feather icon-map-pin"
              :before-change="validateStep3">
              <form data-vv-scope="step-3" autocomplete="off">
                <div id="step-3-loading" class="vs-con-loading__container">
                  <div class="vx-row p-8">
                    <div class="flex w-full flex-row gap-x-8">
                      <div class="flex w-1/2 flex-col">
                        <h4>Adres Seç</h4>
                        <div class="flex bg-white h-full flex-col"
                          style="border-radius: 6px;overflow-y: scroll;max-height: 400px;">
                          <div class="flex flex-col py-3 px-2" v-for="address, index in getAllAdress">
                            <vs-button color="dark" type="border" class="w-full text-left"
                              @click="selectAddress(address)" :style="isActive(address)">
                              <div class="font-bold mb-3 underline-offset-1">
                                Adres Adı :
                                <span class="underline">
                                  {{ address.AD }}
                                </span>
                              </div>
                              <div class="mb-3">
                                <span class="font-bold"> Adress : </span>
                                <span class="font-medium italic">
                                  {{ address.ADRES_1 }}
                                </span>
                              </div>
                            </vs-button>
                          </div>
                        </div>
                      </div>
                      <div class="flex w-1/2 flex-col">
                        <h4>Adres Ekle</h4>
                        <div>
                          <div class=" flex flex-col gap-y-2">
                            <vs-input label="Adres Adı" v-model="newAddressName" class="w-full" name="new_adress_name"
                              v-validate="'required'" />
                            <span class="text-danger">{{ validateErrors.new_adress_name }}</span>
                            <vs-textarea counter="20" label="Counter: 20" :counter-danger.sync="counterDanger"
                              v-model="newAddress" class="bg-white" name="new_adress" height="200px" />
                            <span class="text-danger">{{ validateErrors.new_adress }}</span>
                          </div>
                        </div>
                        <vs-button @click="addAdress">
                          Adresi Kaydet
                        </vs-button>
                        <span class="text-danger">{{ validateErrors.selectedadress }}</span>

                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </tab-content>
          </form-wizard>
        </vs-tab>
        <vs-tab label="Documents">
          <div></div>
        </vs-tab>
        <vs-tab label="Contributors">
          <div></div>
        </vs-tab>
        <vs-tab label="Ecosystem">
          <div></div>
        </vs-tab>
      </vs-tabs>
    </div>

  </vx-card>
</template>
<script>
import { FormWizard, TabContent } from 'vue-form-wizard'
import 'vue-form-wizard/dist/vue-form-wizard.min.css'
import { mapGetters } from 'vuex/dist/vuex.common.js';

// For custom error message
import { Validator } from 'vee-validate';
const dict = {
  custom: {
    company_name: {
      required: 'Müşteri adı alanı zorunludur',
      alpha_spaces: "Müşteri Adı Numara ve Özel Karakter İçeremez",
      max: `Müşteri adı 100 karakterden fazla olamaz`,
      min: "Minumum 3 karakter girilmelidir"
    },
    email: {
      required: 'Email alanı zorunludur',
      email: "Lütfen geçerli bir email adresi giriniz",
      max: `Email 50 karakterden fazla olamaz`
    },
    adres1: {
      required: 'Adres bilgisi zorunludur',
      max: 'Adres bilgisi 50 karakterden fazla olamaz'
    },
    phone_number: {
      required: 'Telefon bilgisi zorunludur',
      phone_rule: 'Telefon numarası 0 ile başlayamaz ve 10 haneli olmalıdır'
    },
    vade: {
      required: 'Vade bilgisi zorunludur',
    },
    price: {
      required: 'Para birimi bilgisi zorunludur '
    },
    company_select: {
      required: 'Müşteri seçilmeli veya eklenmelidir'
    },
    vergi_no: {
      required: 'Vergi no bilgisi zorunludur',
      max: 'Vergi Numarası 10 Haneli olmalıdır',
      min: 'Vergi Numarası 10 Haneli olmalıdır'
    }
  }
};

// register custom messages
Validator.localize('en', dict);


export default {
  data() {
    return {
      isEdit: false,
      selectedAddress: null,
      newAddressName: null,
      newAddress: null,
      activeTab: 0,
      contactType: false,
      counterDanger: false,
      cariType: false,
      firstName: "",
      lastName: "",
      email: "",
      city: "new-york",
      proposalTitle: "",
      jobTitle: "",
      textarea: "",
      eventName: "",
      eventLocation: "san-francisco",
      status: "plannning",
      cityOptions: [
        { text: "New York", value: "new-york" },
        { text: "Chicago", value: "chicago" },
        { text: "San Francisco", value: "san-francisco" },
        { text: "Boston", value: "boston" },
      ],
      statusOptions: [
        { text: "Plannning", value: "plannning" },
        { text: "In Progress", value: "in progress" },
        { text: "Finished", value: "finished" },
      ],
      LocationOptions: [
        { text: "New York", value: "new-york" },
        { text: "Chicago", value: "chicago" },
        { text: "San Francisco", value: "san-francisco" },
        { text: "Boston", value: "boston" },
      ],
      validateErrors: {},
      selectedCustomers: null,
      selectedContact: null,
      selected: {
        companyName: null,
        email: null,
        priceUnits: null,
        phoneNumber: null,
        adres1: "",
        adres2: "",
        adres3: "",
        vade: null,
        vergiNo: null
      },
      contact: { fullName: null, email: null, phoneNumber: null }
    }
  },
  methods: {
    edit() {
      this.isEdit = true;
      this.selected.companyName = this.selectedCustomers.AD;
      this.selected.email = this.selectedCustomers.EMAIL;
      this.selected.priceUnits = this.selectedCustomers.DEFAULTKUR;
      this.selected.vade = this.selectedCustomers.VADEGUN;
      this.selected.vergiNo = this.selectedCustomers.VERGINO;
      this.selected.phoneNumber = this.selectedCustomers.TELEFONNO_1;
      this.selected.adres1 = this.selectedCustomers.ADRES_1;
      this.selected.adres2 = this.selectedCustomers.ADRES_2;
      this.selected.adres3 = this.selectedCustomers.ADRES_3;
    },
    selectAddress(address) {
      if (this.selectedAddress && this.selectedAddress.EVRAKNO == address.EVRAKNO) {
        this.selectedAddress = null
      } else {
        const adres = address;
        this.selectedAddress = adres;
      }
    },
    addAdress() {
      if (this.newAddress !== null && this.newAddressName !== null) {
        try {
          this.$store.dispatch("teklifToplamaStore/addAdress",
            {
              ad: this.newAddressName,
              adres: this.newAddress,
              kod: this.selectedCustomers.KOD
            }
          )
          this.$vs.notify({
            title: "Başarılı",
            text: "Adres Başarıyla Eklendi",
            color: "success",
            position: "bottom-right"
          });
          this.newAddress = null;
          this.newAddressName = null
          this.$store.dispatch("teklifToplamaStore/fetchAdress", this.selectedCustomers.KOD);
        } catch (error) {
          this.$vs.notify({
            title: "Hata",
            text: "Adres Eklenemedi",
            color: "danger",
            position: "bottom-right"
          });
        }

      } else {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen Tüm Alanları Doldurunuz",
          color: "danger",
          position: "bottom-right"
        });
      }
    },
    saveAddress() {
      alert("Adres başarıyla kaydedildi!");
    },
    // addAdress() {
    //   this.$validator.validateAll().then((isValid) => {
    //     if (!isValid) {
    //       // Hataları `validateErrors` nesnesine atıyoruz
    //       this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
    //         acc[error.field] = error.msg;
    //         return acc;
    //       }, {});
    //     } else {
    //       // Geçerli olduğunda `validateErrors`'ı sıfırlayabiliriz
    //       // this.validateErrors = {};

    //       this.$store.dispatch("teklifToplamaStore/addAdress",
    //         {
    //           AD: this.newAddressName,
    //           ADRES: this.newAddress,
    //           CHCODE: this.selectedCustomers.KOD
    //         }
    //       )
    //     }
    //   });
    //   // this.$validator.validate('newAddressName').then((isValid) => {
    //   //   if (!isValid) {
    //   //     // Hata varsa gösterilir
    //   //     alert('Lütfen kullanıcı adını doldurunuz');
    //   //   } else {
    //   //     this.$store.dispatch("teklifToplamaStore/addAdress",
    //   //       {
    //   //         AD: this.newAddressName,
    //   //         ADRES: this.newAddress,
    //   //         CHCODE: this.selectedCustomers.KOD
    //   //       }
    //   //     )
    //   //     alert('Kullanıcı adı doğrulandı!');
    //   //   }
    //   // });
    // },
    search(event) {
      if (event.target.value.length > 2) {
        console.log(event.target.value);
        this.$store.dispatch("teklifToplamaStore/fetchGetCustomers", event.target.value)
      }
    },
    goToTab(index) {
      this.activeTab = index;
    },
    validateStep1() {
      this.$vs.loading({
        container: '#step-1-loading',
        scale: 0.6
      })
      return new Promise((resolve, reject) => {
        this.$validator.validateAll('step-1').then(result => {
          if (result) {
            if (this.cariType || this.isEdit) {
              var json = {
                KOD: this.isEdit ? this.selectedCustomers.KOD : "",
                AD: this.selected.companyName,
                EMAIL: this.selected.email,
                DEFAULTKUR: this.selected.priceUnits,
                TELEFONNO_1: this.selected.phoneNumber,
                ADRES_1: this.selected.adres1,
                ADRES_2: this.selected.adres2,
                ADRES_3: this.selected.adres3,
                B_DEFAULT_VADEGUN: this.selected.vade,
                VERGINO: this.selected.vergiNo
              };
              this.$store.dispatch("teklifToplamaStore/addPotentialCustomer", json).then((data) => {
                this.cariType = false;
                this.isEdit = false;
                this.selectedCustomers = data.data;
                this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.KOD);
                this.selectedContact = null
                this.$vs.loading.close('#step-1-loading > .con-vs-loading')
                resolve(true)

              }).catch(() => {

              })
            } else {
              this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.KOD.trim());
              this.selectedContact = null
              this.$vs.loading.close('#step-1-loading > .con-vs-loading')
              resolve(true)
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
              acc[error.field] = error.msg;
              this.$vs.loading.close('#step-1-loading > .con-vs-loading')
              return acc;
            }, {});
            reject("correct all values");
          }
        })
      })
    },
    validateStep2() {
      this.$vs.loading({
        container: '#step-2-loading',
        scale: 0.6
      })
      return new Promise((resolve, reject) => {
        this.$validator.validateAll("step-2").then(async result => {
          if (result) {
            if (this.contactType) {
              var payload = {
                AD_SOYAD: this.contact.fullName,
                SIRKET_EMAIL_1: this.contact.email,
                IS_TELEFONU: this.contact.phoneNumber,
                SIRKET_CH_KODU: this.selectedCustomers.KOD,
              };
              await this.$store.dispatch("teklifToplamaStore/addContact", payload)
                .then(async (data) => {
                  try {
                    this.contactType = false;

                    await this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.KOD.trim())
                    this.selectedContact = data.data.trim();

                    this.$vs.loading.close('#step-2-loading > .con-vs-loading');
                  } catch (error) {
                    console.log(error)
                  }
                }).catch((e) => {
                  console.error(e)
                  this.$vs.loading.close('#step-2-loading > .con-vs-loading')

                })
              reject("correct all values");
              this.$vs.loading.close('#step-2-loading > .con-vs-loading')

            }
            else {
              resolve(true)
              this.$vs.loading.close('#step-2-loading > .con-vs-loading')
              this.$store.dispatch("teklifToplamaStore/fetchAdress", this.selectedCustomers.KOD);
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
              console.log('acc :>> ', acc);
              acc[error.field] = error.msg;
              this.$vs.loading.close('#step-2-loading > .con-vs-loading')
              console.log('acc :>> ', acc);
              return acc;
            }, {});
            reject("correct all values");
          }
        })
      })
    },
    validateStep3() {
      return new Promise((resolve, reject) => {
        // selectedadress kontrolü
        if (!this.selectedAddress) {
          this.$vs.loading.close('#step-3-loading > .con-vs-loading');
          this.validateErrors = { selectedadress: "Adres seçilmelidir." };
          reject("correct all values");
          return;
        } else {
          this.validateErrors = {}
          this.$vs.notify({
            title: "Başarılı",
            text: "",
            color: "success",
            position: "bottom-right"
          });
          resolve(true);
        }
      });
    }
  },
  components: {
    FormWizard,
    TabContent
  },
  mounted() {
    this.$store.dispatch("teklifToplamaStore/paraBirimleriniGetir");
    this.$store.dispatch("teklifToplamaStore/vadeGetir");
    this.$validator.extend('phone_rule', {
      validate(value) {
        // Telefon numarasının 10 karakter uzunluğunda ve 0 ile başlamadığını kontrol et
        return value.length === 10 && !value.startsWith('0');
      },
      message: 'Telefon numarası 10 karakter uzunluğunda olmalı ve 0 ile başlamamalıdır.'
    });
    this.$validator.attach({
      name: 'new_adress_name',
      rules: 'required'
    });
    this.$validator.attach({
      name: 'new_adress',
      rules: 'required'
    });
  },
  computed: {
    ...mapGetters("teklifToplamaStore", ["getCustomers", "getParaBirimleri", "getVade", "getContacts", "getAllAdress"]),
    isActive() {
      return (address) => {
        if (
          this.selectedAddress && this.selectedAddress.EVRAKNO == address.EVRAKNO

        ) {
          return "background-color:black!important;color:white";
        } else {
          return "background-color:white!important;color:black";
        }
      };
    },
    shouldDisplay() {
      return !this.isEdit && !this.cariType;
    }
  },
  created() {

  },
  watch: {
    selectedCustomers(value) {
      console.log('value :>> ', value);
    },
    cariType(value) {
      if (value) {
        this.selected.companyName = null;
        this.selected.email = null;
        this.selected.priceUnits = null;
        this.selected.vade = null;
        this.selected.vergiNo = null;
        this.selected.phoneNumber = null;
        this.selected.adres1 = null;
        this.selected.adres2 = null;
        this.selected.adres3 = null;
      }
    }
  }
}
</script>
<style>
.vs-tabs--li button.vs-tabs--btn {
  pointer-events: none;
}
</style>
