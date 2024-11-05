<template>
  <vx-card style="min-height: 77vh;" class="z-0">
    <div>
      <vs-tabs alignment="fixed" v-model="activeTab" class="no-click-tabs">
        <vs-tab label="Teklif Listesi">

        </vs-tab>
        <vs-tab label="Müşteri İletişim Bilgileri">
          <form-wizard color="rgba(var(--vs-primary), 1)" errorColor="rgba(var(--vs-danger), 1)" :title="null"
            :subtitle="null" finishButtonText="Teklifi Kaydet" nextButtonText="İleri" backButtonText="Geri"
            step-size="xs" style="min-height: 60vh;background-color: #f2f2f2;">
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
                          v-model="selectedCustomers" autocomplete v-validate="'required'" name="company_select"
                          :iconClear="'open'" :noData="'Veri Yok'">
                          <vs-select-item :key="index" :value="item" :text="getItemText(item)"
                            v-for="item, index in getCustomers" :is-selected.sync="item.isSelected" />
                        </vs-select>
                        <vs-button color="danger" class="mb-1" type="gradient" icon="close" v-if="selectedCustomers"
                          @click="selectedCustomers = null"></vs-button>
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
                <div id="step-3-loading" class="vs-con-loading__container overflow-visible">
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
                            <vs-textarea counter="50" label="" :counter-danger.sync="counterDanger" v-model="newAddress"
                              class="bg-white" name="new_adress" height="200px" />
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
        <vs-tab label="Etiket Bilgileri">
          <div>
            <form-wizard color="black" errorColor="rgba(var(--vs-danger), 1)" :title="null" :subtitle="null"
              finishButtonText="Kaydet" nextButtonText="İleri" backButtonText="Geri" step-size="xs"
              style=" min-height: 60vh;background-color: #f2f2f2;">
              <tab-content title="Tasarım" class="mb-5 min-h-max" icon="feather icon-tag"
                :before-change="validateStep21">
                <!-- tab 1 content -->
                <form data-vv-scope="step-2-1" autocomplete="off">
                  <div id="step-2-1-loading" class="vs-con-loading__container overflow-visible">

                    <div class="flex flex-wrap w-full gap-4">
                      <div class="p-8 design-square" v-for="item in design"
                        :class="{ 'hover-effect': selectedLabel.design == item.ad }"
                        @click="selectedLabel.design == item.ad ? selectedLabel.design = null : selectedLabel.design = item.ad">
                        <img :src="item.img" alt="" style="object-fit: contain;width: 40%;filter: invert(1);">
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <div class="text-danger w-full mt-4 pr-4" style="text-align: right;">{{ validateErrors.design }}
                    </div>
                    <div class="mt-8">
                      <vs-button icon-pack="feather" icon="icon-arrow-left" color="dark" @click="activeTab = 0">
                        Müşteri İletişim Bilgileri
                      </vs-button>
                    </div>
                  </div>
                </form>
              </tab-content>
              <!-- tab 2 content -->
              <tab-content title="Sipariş Adedi" class="mb-5" icon="feather icon-phone" :before-change="validateStep22">
                <form data-vv-scope="step-2-2">
                  <div id="step-2-2-loading" class="vs-con-loading__container overflow-visible">
                    <div class="flex w-full flex-col justify-center items-center">
                      <h4>Sipariş Adedi</h4>
                      <!-- <vs-input placeholder="" class="w-2/5 mt-5" v-model="selectedLabel.orderQuantity" type="number" /> -->
                      <vs-input-number class="w-2/5 mt-5" min="0" v-model="selectedLabel.orderQuantity" />
                    </div>
                    <div class="text-danger w-full mt-4 pr-4" style="text-align: center;">
                      {{ validateErrors.orderQuantity }}
                    </div>
                  </div>
                </form>
              </tab-content>

              <!-- tab 3 content -->
              <tab-content title="Etiket Cinsi" class="mb-5" icon="feather icon-box" :before-change="validateStep23">
                <form data-vv-scope="step-2-3" autocomplete="off">
                  <div id="step-2-3-loading"
                    class="vs-con-loading__container overflow-visible flex justify-center items-center flex-col">
                    <div class="flex flex-wrap w-1/2 gap-4">
                      <div class="p-8 design-square" v-for="item in label" style="width: calc(33% - 16px);"
                        :class="{ 'hover-effect': selectedLabel.label == item.ad }"
                        @click="selectedLabel.label == item.ad ? selectedLabel.label = null : selectedLabel.label = item.ad">
                        <img :src="item.img" alt="" style="object-fit: contain;width: 40%;filter: invert(1);">
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{ validateErrors.label }}</span>

                  </div>
                </form>
              </tab-content>

              <tab-content title="Etiket Görseli" class="mb-5" icon="feather icon-eye" :before-change="validateStep24">
                <form data-vv-scope="step-2-4" autocomplete="off">
                  <div id="step-2-4-loading"
                    class="vs-con-loading__container overflow-visible flex justify-center items-center flex-col">
                    <div class="flex flex-wrap w-1/2 gap-4 justify-center">
                      <div class="p-8 design-square" v-for="item in isLabelPrint" style="width: calc(33% - 16px);"
                        :class="{ 'hover-effect': selectedLabel.labelPrint == item.ad }"
                        @click="selectedLabel.labelPrint == item.ad ? selectedLabel.labelPrint = null : selectedLabel.labelPrint = item.ad">
                        <img :src="item.img" alt="" style="object-fit: contain;width: 40%;filter: invert(1);">
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{ validateErrors.labelPrint }}</span>

                  </div>
                </form>
              </tab-content>
              <tab-content title="Etiket Baskı Montajı" class="mb-5" icon="feather icon-eye"
                :before-change="validateStep25">
                <form data-vv-scope="step-2-5" autocomplete="off">
                  <div id="step-2-5-loading"
                    class="vs-con-loading__container overflow-visible flex justify-center items-center flex-col">
                    <div class="flex flex-wrap w-1/2 gap-4 justify-center">
                      <div class="p-8 design-square" v-for="item in labelPrintType" style="width: calc(33% - 16px);"
                        :class="{ 'hover-effect': selectedLabel.printType == item.ad }"
                        @click="selectedLabel.printType == item.ad ? selectedLabel.printType = null : selectedLabel.printType = item.ad">
                        <img :src="item.img" alt="" style="object-fit: contain;width: 40%;filter: invert(1);">
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <div v-if="selectedLabel.printType == 'Çoklu'" class="mt-5">
                      <vs-input-number v-model="printTypeUnits" label="Adet" color="black" />
                      <!-- <vs-button class="ml-1" color="dark" type="gradient">En-Boy Gir</vs-button> -->
                    </div>
                    <div v-if="selectedLabel.printType == 'Çoklu'" v-for="item, index in multiply"
                      class="mb-4 flex flex-row ">
                      <div class="text-center flex justify-center items-center mr-2 font-bold">{{ index + 1 }}.
                      </div>
                      <div>
                        <vs-input type="number" placeholder=" en" v-model="item.en" class="mb-1" />
                        <vs-input type="number" placeholder="boy" v-model="item.boy" />
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{ validateErrors.multiply }}</span>
                    <span class="text-danger mt-3">{{ validateErrors.printType }}</span>
                  </div>
                </form>
              </tab-content>
            </form-wizard>
          </div>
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
import pencilSvg from "@/assets/images/svg/pencil.svg"
import provaSvg from "@/assets/images/svg/prova.svg"
import repeatSvg from "@/assets/images/svg/repeat.svg"
import revisionSvg from "@/assets/images/svg/revision.svg"
import yeniEtiketSvg from "@/assets/images/svg/yenietiket.svg"
import oppSvg from "@/assets/images/svg/opp.svg"
import tagSvg from "@/assets/images/svg/order.svg"
import sleeveSvg from "@/assets/images/svg/sleeve.svg"
import baskiliSvg from "@/assets/images/svg/baskili.svg"
import baskisizSvg from "@/assets/images/svg/baskisiz.svg"
import boxSvg from "@/assets/images/svg/box.svg"
import boxesSvg from "@/assets/images/svg/boxes.svg"
import boxteamSvg from "@/assets/images/svg/boxteam.svg"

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
    },
    selected_contact: {
      required: 'Kontakt bilgisi zorunludur'
    },

  }
};

// register custom messages
Validator.localize('en', dict);


export default {
  data() {
    return {
      multiply: [],
      enBoy: false,
      printTypeUnits: 0,
      labelPrintType: [
        {
          ad: 'Tek',
          img: boxSvg
        },
        {
          ad: 'Takım',
          img: boxesSvg
        },
        {
          ad: 'Çoklu',
          img: boxteamSvg
        },
      ],
      selectedLabel: {
        design: null,
        orderQuantity: 0,
        label: null,
        labelPrint: null,
        printType: null
      },
      isHovered: false,
      design: [
        {
          ad: 'Yeni',
          img: yeniEtiketSvg
        },
        {
          ad: 'Dış Revize',
          img: pencilSvg
        },
        {
          ad: 'İç Revize',
          img: revisionSvg
        },
        {
          ad: 'RPT',
          img: repeatSvg
        },
        {
          ad: 'Prova',
          img: provaSvg
        }
      ],
      label: [
        {
          ad: 'Etiket',
          img: tagSvg
        },
        {
          ad: 'Sleeve',
          img: sleeveSvg
        },
        {
          ad: 'OPP',
          img: oppSvg
        },
      ],
      isLabelPrint: [
        {
          ad: 'Baskılı',
          img: baskiliSvg
        },
        {
          ad: 'Baskısız',
          img: baskisizSvg
        },
      ],
      isEdit: false,
      selectedAddress: null,
      newAddressName: null,
      newAddress: null,
      activeTab: 1,
      contactType: false,
      counterDanger: false,
      cariType: false,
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
    async addAdress() {

      if (this.newAddress && this.newAddress.length > 50) {
        this.$vs.notify({
          title: "Hata",
          text: "Adres 50 karakterden fazla olamaz",
          color: "danger",
          position: "bottom-right"
        });
      } else {
        if (this.newAddress !== null && this.newAddressName !== null) {
          try {
            this.$vs.loading({
              container: '#step-3-loading',
              scale: 0.6
            })
            await this.$store.dispatch("teklifToplamaStore/addAdress",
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
            this.$vs.loading.close('#step-3-loading > .con-vs-loading')
          } catch (error) {
            this.$vs.loading.close('#step-3-loading > .con-vs-loading')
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
      }
    },
    search(event) {
      if (event.target.value.length > 3) {
        this.$store.dispatch("teklifToplamaStore/fetchGetCustomers", event.target.value)
      } else {
        this.$store.commit("teklifToplamaStore/resetCustomers")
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
                try {
                  this.cariType = false;
                  this.isEdit = false;
                  this.selectedCustomers = data.data;
                  this.$store.dispatch("teklifToplamaStore/getContacts", this.selectedCustomers.KOD);
                  this.selectedContact = null
                  this.$vs.loading.close('#step-1-loading > .con-vs-loading')
                  resolve(true)
                } catch (error) {
                  console.log('error :>> ', error);
                }


              }).catch((e) => {
                console.error(e)
                reject("correct all values");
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
              acc[error.field] = error.msg;
              this.$vs.loading.close('#step-2-loading > .con-vs-loading')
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
          this.$store.dispatch("teklifToplamaStore/addTeklif", {
            EVRAKNO: '',
            ADIM: '2-1',
            CARIKOD: this.selectedCustomers.KOD,
            KONTAKTEVRAKNO: this.selectedContact,
            ADRESEVRAKNO: this.selectedAddress.EVRAKNO,
          })
          this.validateErrors = {}
          this.$vs.notify({
            title: "Başarılı",
            text: "",
            color: "success",
            position: "bottom-right"
          });
          this.activeTab = 2;
          resolve(true);

        }
      });
    },

    validateStep21() {
      return new Promise((resolve, reject) => {
        if (this.selectedLabel.design == null) {
          this.validateErrors = { design: "Tasarım seçilmelidir." };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '2-2', EVRAKNO: this.getEvrak, TASARIM: this.selectedLabel.design })
          this.validateErrors = {}
          resolve(true);
        }
      });
    },
    validateStep22() {
      return new Promise((resolve, reject) => {
        if (this.selectedLabel.orderQuantity < 1) {
          this.validateErrors = { orderQuantity: "Sipariş Adedi Zorunldur." };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '2-3', EVRAKNO: this.getEvrak, ADET: this.selectedLabel.orderQuantity })
          this.validateErrors = {}
          resolve(true);
        }
      });
    },
    validateStep23() {
      return new Promise((resolve, reject) => {
        if (!this.selectedLabel.label) {
          this.validateErrors = { label: "Etiket Cinsi Bilgisi Zorunldur." };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '2-4', EVRAKNO: this.getEvrak, ETIKETCINSI: this.selectedLabel.label })
          this.validateErrors = {}
          resolve(true);
        }
      });
    },
    validateStep24() {
      return new Promise((resolve, reject) => {
        if (!this.selectedLabel.labelPrint) {
          this.validateErrors = { labelPrint: "Etiket Görseli Bilgisi Zorunldur." };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '2-5', EVRAKNO: this.getEvrak, ETIKETGORSEL: this.selectedLabel.labelPrint })
          this.validateErrors = {}
          resolve(true);
        }
      });
    },
    validateStep25() {
      return new Promise((resolve, reject) => {
        if (this.selectedLabel.printType) {
          if (this.selectedLabel.printType == 'Çoklu') {
            if (this.printTypeUnits > 0) {
              if (this.multiply) {
                const validate = this.multiply.find((multiply) => {
                  if (multiply.en == "" || multiply.boy == "") {
                    return true
                  } else {
                    return false
                  }
                })
                if (validate) {
                  this.validateErrors = { multiply: "En boy alanlarının hepsi doldurulmalıdır." };
                  reject("correct all values");
                } else {
                  this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '3-0', EVRAKNO: this.getEvrak, ETIKETBASKIMONTAJ: this.selectedLabel.printType, SATIRLAR: this.multiply })
                  this.validateErrors = {}
                  resolve(true)
                }
              } else {
                this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '3-0', EVRAKNO: this.getEvrak, ETIKETBASKIMONTAJ: this.selectedLabel.printType })
                this.validateErrors = {}
                resolve(true);
              }
            } else {
              this.validateErrors = { printType: "Lütfen Adet Giriniz" }
              reject("correct all values");
            }

          } else {
            this.$store.dispatch("teklifToplamaStore/addTeklifStep", { ADIM: '3-0', EVRAKNO: this.getEvrak, ETIKETBASKIMONTAJ: this.selectedLabel.printType })
            this.validateErrors = {}
            resolve(true);
          }
        } else {
          this.validateErrors = { printType: "Lütfen baskı montaj tipini seçiniz." }
          reject("correct all values");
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
    this.$store.dispatch("teklifToplamaStore/fetchTeklif")
  },
  computed: {
    getItemText() {
      return (item) => {
        if (!item.isSelected) {
          if (item.TIP == "Mevcut") {
            return item.AD
          } else {
            return `<span style='font-weight:bold'>${item.AD}</span><span style='color:red'>  (Potansiyel Müşteri)</span>`
          }
        } else {
          return item.AD
        }
      }
    },
    ...mapGetters("teklifToplamaStore", ["getCustomers", "getParaBirimleri", "getVade", "getContacts", "getAllAdress", "getEvrak", "getTeklifList"]),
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
    printTypeUnits(newVal) {

      while (this.multiply.length < Number(newVal)) {
        this.multiply.push({ TRNUM: '', en: '', boy: '' });
      }
      while (this.multiply.length > Number(newVal)) {
        this.multiply.pop();
      }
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
    },
    'selectedLabel.printType'(value) {
      if (value !== 'Çoklu') {
        this.multiply = []
        this.printTypeUnits = 0
      }
    }
  }
}
</script>
<style>
.vs-tabs--li button.vs-tabs--btn {
  pointer-events: none;
}

.vs-select--icon-clear {
  display: none;
}

.design-square span {
  color: #ffffff;
  font-weight: bold;
  width: 100%;
  background: -webkit-gradient(linear, left top, right top, from(rgba(0, 0, 0, 1)), color-stop(50%, rgba(255, 255, 255, 1)), to(rgba(0, 0, 0, 1)));
  background: linear-gradient(90deg, rgb(27 27 27) 0%, rgb(27 77 101) 50%, rgb(27 27 27) 100%);
  text-align: center;

}

.design-square {
  display: flex;
  box-shadow: inset 0px 0px 9px 5px #015773, 0px 0px 0px #015773;
  border-radius: 20px;
  width: calc(20% - 16px);
  min-height: 200px;
  background: #000000e3;
  background-image: linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgb(79 78 78) 100%);
  justify-content: center;
  align-items: center;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.1s ease-in-out;
  font-size: 15px;
}

.design-square:hover {
  background-image: linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(1, 87, 115, 1) 100%);
  box-shadow: inset 0px 0px 0px 0px #015773,
    0px 0px 8px 5px #015773;
  font-size: 15px;
}

.design-square.hover-effect {
  background-image: linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(1, 87, 115, 1) 100%);
  box-shadow: inset 0px 0px 0px 0px #015773,
    0px 0px 8px 5px #015773;
}
</style>
