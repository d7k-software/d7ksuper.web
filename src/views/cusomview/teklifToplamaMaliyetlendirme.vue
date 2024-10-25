<template>
  <vx-card style="min-height: 77vh;">
    <div class="mt-5">
      <vs-tabs alignment="fixed" v-model="activeTab" class="no-click-tabs">
        <vs-tab label="Aşama 1">
          <form-wizard color="rgba(var(--vs-primary), 1)" errorColor="rgba(var(--vs-danger), 1)" :title="null"
            :subtitle="null" finishButtonText="Kaydet" nextButtonText="İleri" backButtonText="Geri" step-size="xs">
            <tab-content title="Müşteri Bilgileri" class="mb-5" icon="feather icon-user" :before-change="validateStep1">
              <!-- tab 1 content -->
              <form data-vv-scope="step-1">
                <div class="flex flex-col w-full justify-center items-center gap-y-4">
                  <div class="flex w-1/2 flex-col">
                    <label>Yeni Müşteri Ekle</label>
                    <vs-switch v-model="cariType" />
                  </div>
                  <div class="flex w-1/2 flex-col" v-if="!cariType">
                    <vs-select class="w-full" label="Müşteri Seç" v-model="selectedCustomers" autocomplete
                      v-validate="'required'" name="company_select">
                      <div :key="index" v-for="item, index in getCustomers">
                        <vs-select-group :title="item.title" v-if="item.group">
                          <vs-select-item :key="index" :value="item.KOD.trim()" :text="item.AD"
                            v-for="item, index in item.group" />
                        </vs-select-group>
                      </div>
                    </vs-select>
                    <span class="text-danger">{{ validateErrors.company_select }}</span>
                  </div>
                  <div class="flex w-full gap-x-8 flex-row" v-else>
                    <div class="w-1/2 gap-y-2 px-8">
                      <div>
                        <vs-input label="Müşteri Adı" v-model="selected.companyName" class="w-full" name="company_name"
                          v-validate="'required|max:100|min:3'" />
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
                    </div>
                    <div class="w-1/2 gap-y-2 px-8">
                      <div class="">
                        <vs-input label="Telefon Numarası" v-model="selected.phoneNumber" class="w-full"
                          name="phone_number" type="number" v-validate="'required|phone_rule'" />
                        <span class="text-danger">{{ validateErrors.phone_number }}</span>
                      </div>
                      <div class="mt-5">
                        <vs-textarea counter="50" label="Adres 1" name="adres" :counter-danger.sync="counterDanger"
                          v-model="selected.adres" v-validate="'required|max:50'" />
                        <span class="text-danger">{{ validateErrors.adres }}</span>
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
                        <span class="text-danger">{{ validateErrors.vergiNo }}</span>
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
                    <vs-select v-model="selectedContact" class="w-full select-large" label="Kontakt Seç" autocomplete>
                      <vs-select-item :key="index + 'cari'" :value="item.EVRAKNO" :text="item.AD_SOYAD"
                        v-for="(item, index) in getContacts" class="w-full" />
                    </vs-select>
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
              </form>
            </tab-content>

            <!-- tab 3 content -->
            <tab-content title="Step 3" class="mb-5" icon="feather icon-image" :before-change="validateStep3">
              <form data-vv-scope="step-3">
                <div class="vx-row">
                  <div class="vx-col md:w-1/2 w-full">
                    <vs-input label="Event Name" v-model="eventName" class="w-full mt-5" name="event_name"
                      v-validate="'required|alpha_spaces'" />
                    <span class="text-danger"></span>
                  </div>
                  <div class="vx-col md:w-1/2 w-full">
                    <vs-select v-model="city" class="w-full select-large mt-5" label="Event Location">
                      <vs-select-item :key="index" :value="item.value" :text="item.text"
                        v-for="(item, index) in cityOptions" class="w-full" />
                    </vs-select>
                  </div>
                  <div class="vx-col md:w-1/2 w-full mt-5">
                    <vs-select v-model="status" class="w-full select-large" label="Event Status">
                      <vs-select-item :key="index" :value="item.value" :text="item.text"
                        v-for="(item, index) in statusOptions" class="w-full" />
                    </vs-select>
                  </div>
                  <div class="vx-col md:w-1/2 w-full md:mt-8">
                    <div class="demo-alignment">
                      <span>Requirements:</span>
                      <div class="flex">
                        <vs-checkbox>Staffing</vs-checkbox>
                        <vs-checkbox>Catering</vs-checkbox>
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
      <button @click="goToTab(1)">Tab 2'ye Git</button>
    </div>
  </vx-card>
</template>
<script>
import { FormWizard, TabContent } from 'vue-form-wizard'
import { defineRule } from 'vee-validate';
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
    adres: {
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

    }
  }
};

// register custom messages
Validator.localize('en', dict);


export default {
  data() {
    return {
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
        adres: null,
        vade: null,
        vergiNo: null
      },
      contact: { fullName: null, email: null, phoneNumber: null }
    }
  },
  methods: {
    goToTab(index) {
      this.activeTab = index;
    },
    validateStep1() {
      console.log('this.$validator :>> ', this.$validator);
      return new Promise((resolve, reject) => {
        this.$validator.validateAll('step-1').then(result => {
          if (result) {
            if (this.cariType) {
              var json = {
                AD: this.selected.companyName,
                EMAIL: this.selected.email,
                DEFAULTKUR: this.selected.priceUnits,
                TELEFONNO_1: this.selected.phoneNumber,
                ADRES_1: this.selected.adres,
                B_DEFAULT_VADEGUN: this.selected.vade,
                VERGINO: this.selected.vergiNo
              };
              this.$store.dispatch("teklifToplamaStore/addPotentialCustomer", json).then((data) => {
                this.cariType = false;
                this.selectedCustomers = data.data.trim();
                this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers);
                this.selectedContact = null
                resolve(true)
              }).catch(() => {

              })
            } else {
              this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.trim());
              this.selectedContact = null
              resolve(true)
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
              acc[error.field] = error.msg;
              return acc;
            }, {});
            reject("correct all values");
          }
        })
      })
    },
    validateStep2() {
      return new Promise((resolve, reject) => {
        this.$validator.validateAll("step-2").then(async result => {
          if (result) {
            if (this.contactType) {
              var payload = {
                AD_SOYAD: this.contact.fullName,
                SIRKET_EMAIL_1: this.contact.email,
                IS_TELEFONU: this.contact.phoneNumber,
                SIRKET_CH_KODU: this.selectedCustomers,
              };
              await this.$store.dispatch("teklifToplamaStore/addContact", payload)
                .then(async (data) => {
                  try {
                    console.log('data :>> ', data);
                    this.contactType = false;
                    await this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.trim())
                    console.log('data.data.trim() :>> ', data.data);
                    this.selectedContact = data.data.trim();
                  } catch (error) {
                    console.log(error)
                  }
                }).catch((e) => { console.error(e) })
              reject("correct all values");
            }
            else {
              resolve(true)
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
              acc[error.field] = error.msg;
              return acc;
            }, {});
            reject("correct all values");
          }
        })
      })
    },
    validateStep3() {
      return new Promise((resolve, reject) => {
        this.$validator.validateAll("step-3").then(result => {
          if (result) {
            alert("Form submitted!");
            resolve(true)
          } else {
            this.validateErrors = this.$validator.errors.items.reduce((acc, error) => {
              acc[error.field] = error.msg;
              return acc;
            }, {});
            reject("correct all values");
          }
        })
      })
    }
  },
  components: {
    FormWizard,
    TabContent
  },
  mounted() {
    this.$store.dispatch("teklifToplamaStore/fetchGetCustomers");
    this.$store.dispatch("teklifToplamaStore/paraBirimleriniGetir");
    this.$store.dispatch("teklifToplamaStore/vadeGetir");


    this.$validator.extend('phone_rule', {
      validate(value) {
        // Telefon numarasının 10 karakter uzunluğunda ve 0 ile başlamadığını kontrol et
        return value.length === 10 && !value.startsWith('0');
      },
      message: 'Telefon numarası 10 karakter uzunluğunda olmalı ve 0 ile başlamamalıdır.'
    });
  },
  computed: {
    ...mapGetters("teklifToplamaStore", ["getCustomers", "getParaBirimleri", "getVade", "getContacts"]),
  },
  created() {

  }
}
</script>
<style>
.vs-tabs--li button.vs-tabs--btn {
  pointer-events: none;
  /* Tıklamayı tamamen devre dışı bırakır */
}
</style>
