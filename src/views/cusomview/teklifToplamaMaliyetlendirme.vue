<template>
  <vx-card style="min-height: 77vh" class="z-0" id="teklifToplamaMaliyetlendirme">
    <div>
      <vs-tabs alignment="fixed" v-model="activeTab" class="no-click-tabs">
        <vs-tab label="Teklif Listesi">
          <div id="teklif" class="vs-con-loading__container">
            <div class="pt-2 w-full flex justify-between items-end p-6">
              <vs-input class="w-4/12" placeholder="Ara..." v-model="searchOffer" />
              <vs-button color="danger" type="gradient" icon="add" @click="newOffer">Yeni</vs-button>
            </div>
            <div class="grid grid-cols-2 gap-6 p-6 bg-blue-50 min-h-min">
              <div v-for="(item, index) in getTeklifList" :key="index"
                class="p-6 bg-white border border-blue-300 rounded-lg ease-in-out duration-300 teklifItem relative"
                style="height: 100%;" @click="getTeklif(item)">
                <div class="absolute" style="top:10px;right: 10px;" @click.stop="deleteTeklif(item)"
                  v-if="item.STATU == 'Taslak'">
                  <span class="material-icons text-gray-400 text-xxl mr-1" style="color:red">delete</span>
                </div>
                <div class="flex flex-col items-start mb-4 gap-y-1">
                  <h3 style="color: #eb8d6a" class="text-xl font-bold text-blue-600" v-if="item.ACIKLAMA">
                    {{ item.ACIKLAMA }}
                  </h3>
                  <div class="flex-row flex items-center">
                    <span class="material-icons text-xxl mr-1">business</span>
                    <h5 class="text-xl font-semi text-blue-600 mb-0 capitalize">
                      {{ item.CARIAD }}
                    </h5>
                  </div>
                </div>
                <div class="space-y-3">
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">confirmation_number</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Teklif No
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.EVRAKNO }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">person</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      İlgili kişi
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.KONTAKT_AD_SOYAD }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">flag</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Adım
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <div style="
                      height: 15px;
                      width: 100px;
                      border-radius: 10px;
                      border: 1px solid #bcceff;
                    " :style="gradientStyle()"></div>
                    <!-- <p class="mb-0 text-gray-800">{{ item.ADIM }}</p> -->
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">layers</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Etiket Baskı Montaj
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.ETIKETBASKIMONTAJ }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">style</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Etiket Cinsi
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.ETIKETCINSI }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">image</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Etiket Görsel
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.ETIKETGORSEL }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">brush</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Tasarım
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.TASARIM }}</p>
                  </div>
                  <div class="flex items-center">
                    <span class="material-icons text-gray-400 text-xl mr-2">insert_drive_file</span>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 180px">
                      Statü
                    </p>
                    <p class="mb-0 font-medium text-gray-600 w-40" style="width: 10px">
                      :
                    </p>
                    <p class="mb-0 text-gray-800">{{ item.STATU }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <vs-prompt @cancel="deleteTeklifEvrakNo = null" @accept="acceptDeleteTeklif" color="danger" @close=""
            :active.sync="deleteTeklifDialog" accept-text="Sil" cancel-text="Vazgeç" title="Taslak Teklifini Sil">
            <div class="con-exemple-prompt">
              Teklif Silinecek Emin Misiniz
            </div>
          </vs-prompt>
        </vs-tab>
        <vs-tab label="Müşteri İletişim Bilgileri">
          <form-wizard color="rgba(var(--vs-primary), 1)" errorColor="rgba(var(--vs-danger), 1)" :title="null"
            :subtitle="null" finishButtonText="Teklifi Kaydet" nextButtonText="İleri" :start-index="customerFormWizard"
            backButtonText="Geri" step-size="xs" style="min-height: 60vh; background-color: #f2f2f2" ref="customerInfo">
            <tab-content title="Müşteri Bilgileri" class="mb-5 min-h-max" icon="feather icon-user"
              :before-change="validateStep1">
              <!-- tab 1 content -->
              <form data-vv-scope="step-1" autocomplete="off">
                <div id="step-1-loading" class="vs-con-loading__container">
                  <div class="flex flex-col w-full justify-center items-center gap-y-4">
                    <div class="w-1/2">
                      <label for="" class="vs-select--label">Teklif</label>
                      <vs-input class="w-full" placeholder="Teklif Açıklaması Ekle" v-model="teklifAciklama" />
                    </div>
                    <div class="flex w-1/2 flex-col" v-if="!isEdit">
                      <label>Yeni Müşteri Ekle</label>
                      <vs-switch v-model="cariType" />
                    </div>
                    <div class="flex w-full flex-col" v-else>
                      <vs-button color="dark" type="filled" @click="isEdit = false">Geri Dön</vs-button>
                    </div>
                    <div class="flex w-1/2 flex-col" v-if="shouldDisplay">
                      <div class="w-full flex flex-row items-end gap-x-2">
                        <div class="w-full" v-if="!selectedCustomers">
                          <vs-select @input-change="search" ref="mySelect" class="w-full" label="Müşteri Seç"
                            v-model="selectedCustomers" autocomplete v-validate="'required'" name="company_select"
                            :iconClear="'open'" :noData="'Veri Yok'">
                            <vs-select-item :key="index" :value="item" :text="getItemText(item)"
                              v-for="(item, index) in getCustomers" :is-selected.sync="item.isSelected" />
                          </vs-select>
                        </div>
                        <div v-else class="w-full">
                          <label for="" class="vs-select--label">Müşteri</label>
                          <div class="w-full" style="
                              padding: 10px;
                              background-color: white;
                              border-radius: 5px;
                              border: 1px solid rgba(var(--vs-primary), 1);
                            ">
                            {{ selectedCustomers.AD }}
                          </div>
                        </div>
                        <vs-button color="danger" class="mb-1" type="gradient" icon="close" v-if="selectedCustomers"
                          @click="selectedCustomers = null"></vs-button>
                        <vs-button color="warning" type="filled" icon="edit" v-if="
                          selectedCustomers &&
                          selectedCustomers.TIP == 'Potansiyel'
                        " @click="edit">Düzenle</vs-button>
                      </div>

                      <span class="text-danger">{{
                        validateErrors.company_select
                      }}</span>
                    </div>
                    <div class="flex w-full gap-x-8 flex-row" v-else>
                      <div class="w-1/2 gap-y-2 px-8">
                        <div>
                          <vs-input label="Müşteri Adı" v-model="selected.companyName" class="w-full"
                            name="company_name" v-validate="'required|max:100|min:3'" />
                          <span class="text-danger">{{
                            validateErrors.company_name
                          }}</span>
                        </div>
                        <div>
                          <vs-input label="E-mail" v-model="selected.email" class="w-full" name="email"
                            v-validate="'required|max:50|email'" />
                          <span class="text-danger">{{
                            validateErrors.email
                          }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-select class="w-full" label="Para Birimi" v-model="selected.priceUnits" autocomplete
                            name="price" v-validate="'required'">
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                              v-for="(item, index) in getParaBirimleri" />
                          </vs-select>
                          <span class="text-danger">{{
                            validateErrors.price
                          }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-select class="w-full" v-validate="'required'" label="Vade Seç" v-model="selected.vade"
                            name="vade" autocomplete>
                            <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                              v-for="(item, index) in getVade" />
                          </vs-select>
                          <span class="text-danger">{{
                            validateErrors.vade
                          }}</span>
                        </div>
                        <div class="">
                          <vs-input label="Vergi No" v-model="selected.vergiNo" class="w-full" name="vergi_no"
                            type="number" />
                          <span class="text-danger">{{
                            validateErrors.vergi_no
                          }}</span>
                        </div>
                      </div>
                      <div class="w-1/2 gap-y-2 px-8">
                        <div class="">
                          <vs-input label="Telefon Numarası" v-model="selected.phoneNumber" class="w-full"
                            name="phone_number" type="number" v-validate="'required|phone_rule'" />
                          <span class="text-danger">{{
                            validateErrors.phone_number
                          }}</span>
                        </div>
                        <div class="mt-5">
                          <vs-textarea counter="50" class="bg-white" label="Adres 1" name="adres1"
                            :counter-danger.sync="counterDanger" v-model="selected.adres1"
                            v-validate="'required|max:50'" />
                          <span class="text-danger">{{
                            validateErrors.adres1
                          }}</span>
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
                        @click="contactType = false">Kontakt Seç
                      </vs-button>
                    </div>
                    <div class="flex w-1/2 flex-col" v-if="!contactType">
                      <vs-select name="selected_contact" v-model="selectedContact" class="w-full select-large"
                        label="Kontakt Seç" autocomplete v-validate="'required'">
                        <vs-select-item :key="index + 'cari'" :value="item.EVRAKNO" :text="item.AD_SOYAD"
                          v-for="(item, index) in getContacts" class="w-full" />
                      </vs-select>
                      <span class="text-danger">{{
                        validateErrors.selected_contact
                      }}</span>
                    </div>
                    <div class="flex w-1/2 flex-col" v-else>
                      <div>
                        <div>
                          <vs-input label="Ad Soyad" v-model="contact.fullName" class="w-full" name="fullName"
                            v-validate="'required|max:100'" />
                          <span class="text-danger">{{
                            validateErrors.fullName
                          }}</span>
                        </div>
                        <div>
                          <vs-input label="E-mail" v-model="contact.email" class="w-full" name="contactEmail"
                            v-validate="'required|max:50|email'" />
                          <span class="text-danger">{{
                            validateErrors.contactEmail
                          }}</span>
                        </div>
                        <div class="">
                          <vs-input label="Telefon Numarası" v-model="contact.phoneNumber" class="w-full"
                            name="contactPhoneNumber" type="number" v-validate="'required|phone_rule'" />
                          <span class="text-danger">{{
                            validateErrors.contactPhoneNumber
                          }}</span>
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
                        <div class="flex bg-white h-full flex-col" style="
                            border-radius: 6px;
                            overflow-y: scroll;
                            max-height: 400px;
                          ">
                          <div class="flex flex-col py-3 px-2" v-for="(address, index) in getAllAdress">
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
                          <div class="flex flex-col gap-y-2">
                            <vs-input label="Adres Adı" v-model="newAddressName" class="w-full" name="new_adress_name"
                              v-validate="'required'" />
                            <vs-textarea counter="50" label="" :counter-danger.sync="counterDanger" v-model="newAddress"
                              class="bg-white" name="new_adress" height="200px" />
                          </div>
                        </div>
                        <vs-button @click="addAdress">
                          Adresi Kaydet
                        </vs-button>
                        <span class="text-danger">{{
                          validateErrors.selectedadress
                        }}</span>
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
            <form-wizard ref="tagInfo" color="black" errorColor="rgba(var(--vs-danger), 1)" :title="null"
              :start-index="tagInfoFormWizard" :subtitle="null" finishButtonText="Kaydet" nextButtonText="İleri"
              backButtonText="Geri" step-size="xs" style="min-height: 60vh; background-color: #f2f2f2">
              <tab-content title="Tasarım" class="mb-5 min-h-max" icon="feather icon-tag"
                :before-change="validateStep21">
                <!-- tab 1 content -->
                <form data-vv-scope="step-2-1" autocomplete="off">
                  <div id="step-2-1-loading" class="vs-con-loading__container overflow-visible">
                    <div class="flex flex-wrap w-full gap-4">
                      <div class="p-8 design-square" v-for="item in design" :class="{
                        'hover-effect': selectedLabel.design == item.ad,
                      }" @click="
                        selectedLabel.design == item.ad
                          ? (selectedLabel.design = null)
                          : (selectedLabel.design = item.ad)
                        ">
                        <img :src="item.img" alt="" style="
                            object-fit: contain;
                            width: 40%;
                            filter: invert(1);
                          " />
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <div class="text-danger w-full mt-4 pr-4" style="text-align: right">
                      {{ validateErrors.design }}
                    </div>
                    <div class="mt-8">
                      <vs-button icon-pack="feather" icon="icon-arrow-left" color="dark" @click="goTabForm()">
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
                      <vs-input-number class="w-3/5 mt-5 adet" min="0" v-model="selectedLabel.orderQuantity" />
                    </div>
                    <div class="text-danger w-full mt-4 pr-4" style="text-align: center">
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
                      <div class="p-8 design-square" v-for="item in label" style="width: calc(33% - 16px)" :class="{
                        'hover-effect': selectedLabel.label == item.ad,
                      }" @click="
                        selectedLabel.label == item.ad
                          ? (selectedLabel.label = null)
                          : (selectedLabel.label = item.ad)
                        ">
                        <img :src="item.img" alt="" style="
                            object-fit: contain;
                            width: 40%;
                            filter: invert(1);
                          " />
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{
                      validateErrors.label
                    }}</span>
                  </div>
                </form>
              </tab-content>

              <tab-content title="Etiket Görseli" class="mb-5" icon="feather icon-eye" :before-change="validateStep24">
                <form data-vv-scope="step-2-4" autocomplete="off">
                  <div id="step-2-4-loading"
                    class="vs-con-loading__container overflow-visible flex justify-center items-center flex-col">
                    <div class="flex flex-wrap w-1/2 gap-4 justify-center">
                      <div class="p-8 design-square" v-for="item in isLabelPrint" style="width: calc(33% - 16px)"
                        :class="{
                          'hover-effect': selectedLabel.labelPrint == item.ad,
                        }" @click="
                          selectedLabel.labelPrint == item.ad
                            ? (selectedLabel.labelPrint = null)
                            : (selectedLabel.labelPrint = item.ad)
                          ">
                        <img :src="item.img" alt="" style="
                            object-fit: contain;
                            width: 40%;
                            filter: invert(1);
                          " />
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{
                      validateErrors.labelPrint
                    }}</span>
                  </div>
                </form>
              </tab-content>
              <tab-content title="Etiket Baskı Montajı" class="mb-5" icon="feather icon-eye"
                :before-change="validateStep25">
                <form data-vv-scope="step-2-5" autocomplete="off">
                  <div id="step-2-5-loading"
                    class="vs-con-loading__container overflow-visible flex justify-center items-center flex-col">
                    <div class="flex flex-wrap w-1/2 gap-4 justify-center">
                      <div class="p-8 design-square" v-for="item in labelPrintType" style="width: calc(33% - 16px)"
                        :class="{
                          'hover-effect': selectedLabel.printType == item.ad,
                        }" @click="
                          selectedLabel.printType == item.ad
                            ? (selectedLabel.printType = null)
                            : (selectedLabel.printType = item.ad)
                          ">
                        <img :src="item.img" alt="" style="
                            object-fit: contain;
                            width: 40%;
                            filter: invert(1);
                          " />
                        <span class="mt-8">
                          {{ item.ad }}
                        </span>
                      </div>
                    </div>
                    <div v-if="selectedLabel.printType == 'Çoklu'" class="mt-5">
                      <vs-input-number v-model="printTypeUnits" label="Adet" color="black" />
                      <!-- <vs-button class="ml-1" color="dark" type="gradient">En-Boy Gir</vs-button> -->
                    </div>
                    <div v-if="selectedLabel.printType == 'Çoklu'" v-for="(item, index) in multiply"
                      class="mb-4 flex flex-row">
                      <div class="text-center flex justify-center items-center mr-2 font-bold">
                        {{ index + 1 }}.
                      </div>
                      <div>
                        <vs-input type="number" placeholder="en" v-model="item.EN" class="mb-1" />
                        <vs-input type="number" placeholder="boy" v-model="item.BOY" />
                      </div>
                    </div>
                    <span class="text-danger mt-3">{{
                      validateErrors.multiply
                    }}</span>
                    <span class="text-danger mt-3">{{
                      validateErrors.printType
                    }}</span>
                  </div>
                </form>
              </tab-content>
            </form-wizard>
          </div>
        </vs-tab>
        <vs-tab label="Hammadde Bilgileri">
          <div id="hammadde-loading" style="min-height: 100px"
            class="vs-con-loading__container w-8/12 flex justify-between mt-12 justify-self-center">
            <div class="w-3/12">
              <div class="flex w-full flex-col addDiv mb-2" @click="addHammadde">
                <span class="material-icons" style="color: rgba(var(--vs-primary), 1); font-size: 30px">add_box</span>
                Hammadde Ekle
              </div>
              <div class="flex w-full flex-col addDiv mb-2" v-for="index in hammaddeCount" style="position: relative">
                <span class="material-icons" @click="hammaddeDec(index - 1)" style="
                    right: 5px;
                    top: 5px;
                    position: absolute;
                    color: #ff0000b5;
                    font-size: 20px;
                  ">close</span>
                <div v-if="hammaddeRow[index - 1]" class="flex flex-col" style="font-size: 12px; padding: 25px 10px">
                  <table id="hammaddeList">
                    <tr class="kodAd">
                      <td>KOD</td>
                      <td>:</td>
                      <td>
                        {{
                          hammaddeKodList[index - 1].KOD
                            ? hammaddeKodList[index - 1].KOD
                            : null
                        }}
                      </td>
                    </tr>
                    <tr class="kodAd">
                      <td>AD</td>
                      <td>:</td>
                      <td>
                        {{
                          hammaddeKodList[index - 1].AD
                            ? hammaddeKodList[index - 1].AD
                            : null
                        }}
                      </td>
                    </tr>
                    <tr v-for="i in 6" :key="i">
                      <template v-if="hammaddeRow[index - 1][`gk${i}`]">
                        <td></td>
                        <td></td>
                        <td>{{ hammaddeRow[index - 1][`gk${i}`] }}</td>
                      </template>
                    </tr>
                  </table>
                </div>
                <div v-else>
                  <span>Yeni</span>
                </div>
              </div>
            </div>
            <div class="flex flex-col w-7/12" v-if="hammaddeCount > 0 && hammaddeVisible">
              <vs-button class="w-full mb-8" color="danger" type="gradient" @click="resetGkList">Temizle</vs-button>
              <vs-select autocomplete :class="{ hammadde: hammadde.type }" class="w-full mb-4" label="Hammadde"
                v-model="hammadde.type" :disabled="hammadde.type">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD"
                  v-for="(item, index) in getHammaddeList" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk1 }" class="w-full mb-4" v-model="hammadde.gk1"
                v-if="getGk1List.length > 0 && getGk1List[0].KOD !== ''" :disabled="hammadde.gk1">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk1List" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk2 }" class="w-full mb-4" v-model="hammadde.gk2"
                v-if="getGk2List.length > 0 && getGk2List[0].KOD !== ''" :disabled="hammadde.gk2">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk2List" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk3 }" class="w-full mb-4" v-model="hammadde.gk3"
                v-if="getGk3List.length > 0 && getGk3List[0].KOD !== ''" :disabled="hammadde.gk3">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk3List" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk4 }" class="w-full mb-4" v-model="hammadde.gk4"
                v-if="getGk4List.length > 0 && getGk4List[0].KOD !== ''" :disabled="hammadde.gk4">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk4List" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk5 }" class="w-full mb-4" v-model="hammadde.gk5"
                v-if="getGk5List.length > 0 && getGk5List[0].KOD !== ''" :disabled="hammadde.gk5">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk5List" />
              </vs-select>
              <vs-select autocomplete :class="{ hammadde: hammadde.gk6 }" class="w-full mb-4" v-model="hammadde.gk6"
                v-if="getGk6List.length > 0 && getGk6List[0].KOD !== ''" :disabled="hammadde.gk6">
                <vs-select-item :key="index" :value="item.KOD" :text="item.AD" v-for="(item, index) in getGk6List" />
              </vs-select>
              <vs-button v-if="canSave()" @click="addHammaddeRow()">Kaydet</vs-button>
            </div>
          </div>
          <div class="w-full flex justify-between">
            <vs-button icon-pack="feather" icon="icon-arrow-left" color="dark" @click="goTabForm()">
              Etiket Bilgileri
            </vs-button>
            <vs-button icon-pack="feather" icon="icon-arrow-right" color="dark" @click="saveHammadde()"
              v-if="hammaddeRow.length > 0">
              İleri
            </vs-button>
          </div>
        </vs-tab>
        <vs-tab label="Baskı Özellikleri">
          <form-wizard ref="printSpec" color="black" errorColor="rgba(var(--vs-danger), 1)" :title="null"
            :start-index="printSpecFormWizard" @on-change="printSpecChange" :subtitle="null" finishButtonText="Kaydet"
            nextButtonText="İleri" backButtonText="Geri" step-size="xs"
            style="min-height: 60vh; background-color: #f2f2f2">
            <tab-content title="Etiket Görsel Yükle" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="validateStep40">
              <div id="prinSpecId" class="vs-con-loading__container">
                <div class="upload-container w-9/12" v-if="!getFileUrl">
                  <form @submit.prevent="handleFileUpload" data-vv-scope="step-4-0" autocomplete="off"
                    class="w-full gap-y-4">
                    <label for="file-upload" class="file-label">
                      <i class="material-icons">cloud_upload</i>
                      <span>{{
                        selectedFile ? selectedFile.name : "Resim Yükle"
                      }}</span>
                    </label>
                    <input id="file-upload" type="file" accept=".pdf,.doc,.docx,image/*" @change="onFileSelected"
                      hidden />
                    <div v-if="getPercentage !== null" class="progress-bar mb-2">
                      <div class="progress" :style="{ width: `${getPercentage}%` }"></div>
                      <span class="progress-text">{{ getPercentage }}%</span>
                    </div>
                    <div class="w-full text-center vs-con-loading__container" v-if="fileReady" id="fileReady">
                      Dosya Hazırlanıyor
                    </div>
                    <vs-button type="gradient" color="primary" class="w-full" v-if="selectedFile"
                      @click="handleFileUpload">Yükle</vs-button>

                  </form>

                </div>
                <div v-else class="w-min flex items-center flex-col" style="min-height: 100px">
                  <div class="relative flex items-center" style="
                    min-height: 100px;
                    border-radius: 6px;
                    padding: 10px;
                    min-height: 100px;
                    box-shadow: rgb(0 0 0 / 45%) 0 0 10px 1px;
                  ">
                    <div style="
                      position: absolute;
                      top: 10px;
                      right: 10px;
                      cursor: pointer;
                      background-color: rgba(255, 255, 255, 0.3);
                      height: 25px;
                    " @click="resetUrl()">
                      <span class="material-icons" style="color: red">close</span>
                    </div>
                    <!-- <img :src="getFileUrl" style="min-width:20vw;max-width: 70vw;object-fit: contain" alt="">
                    -->
                    <!-- Görüntüleme Mantığı -->
                    <template v-if="detectFileType(filePath) === 'image'">
                      <img :src="getFileUrl" style="
                        min-width: 20vw;
                        max-width: 70vw;
                        object-fit: contain;
                      " alt="Yüklenen Resim" />
                    </template>
                    <template v-else-if="detectFileType(filePath) === 'pdf'">
                      <iframe :src="getFileUrl" style="min-width: 70vw; max-width: 70vw; height: 70vh"
                        frameborder="0"></iframe>
                    </template>
                    <template v-else-if="detectFileType(filePath) === 'word'" class="text-center">
                      <a :href="getFileUrl" target="_blank" class="text-blue-500 flex flex-col">
                        <span class="material-icons text-gray-400" style="font-size:160px;">file_present</span>
                        Word Dosyasını İndir
                      </a>
                    </template>
                    <template v-else>
                      <p>Bu dosya türü desteklenmiyor.</p>
                    </template>

                  </div>
                </div>
                <div class="text-danger w-full mt-4 pr-4" style="text-align: center">
                  {{ validateErrors.filePath }}
                </div>
                <vs-button style="" icon-pack="feather" class="mt-" icon="icon-arrow-left" color="dark"
                  @click="goTabForm()">
                  Hammadde Bilgileri
                </vs-button>
              </div>
            </tab-content>
            <tab-content title="Etiket Sarım Yönü" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="validateStep41">
              <form data-vv-scope="step-4-1" autocomplete="off">
                <div class="flex w-full flex-col px-8 items-center flex-wrap">
                  <h3 class="py-8 w-full">Etiket Sarım Yönü</h3>
                  <h4 class="pl-12 mb-6 w-full">Dışa Sarım</h4>
                  <div class="flex flex-row w-full gap-x-8 gap-y-8 justify-center flex-wrap">
                    <div v-for="sarim in sarimList1" class="w-2/12 design-square"
                      :class="{ 'hover-effect': labelDirection == sarim.name }" @click="
                        labelDirection == sarim.name
                          ? (labelDirection = null)
                          : (labelDirection = sarim.name)
                        ">
                      <img class="object-contain w-1/2" :src="sarim.src" style="filter: invert(1)" />
                      <span class="mt-6">
                        {{ sarim.name }}
                      </span>
                    </div>
                    <h4 class="pl-12 mb-2 w-full">içe Sarım</h4>

                    <div v-for="sarim in sarimList2" class="w-2/12 design-square"
                      :class="{ 'hover-effect': labelDirection == sarim.name }" @click="
                        labelDirection == sarim.name
                          ? (labelDirection = null)
                          : (labelDirection = sarim.name)
                        ">
                      <img class="object-contain w-1/2" :src="sarim.src" style="filter: invert(1)" />
                      <span class="mt-6">
                        {{ sarim.name }}
                      </span>
                    </div>
                    <div class="text-danger w-full mt-4 pr-4" style="text-align: center">
                      {{ validateErrors.labelDirection }}
                    </div>
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Renk Seçimi" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="validateStep42">
              <form data-vv-scope="step-4-2" autocomplete=" off">
                <div class="w-full flex items-center mt-8 flex-col gap-y-4">
                  <!-- <vs-select class="w-8/12" label="RenkSeç" v-model="selectedColorType" autocomplete
                    v-validate="'required'" name="company_select" :noData="'Veri Yok'">
                    <vs-select-item :key="index" :value="item" v-for="(item, index) in colorType" :text="item" />
                  </vs-select> -->
                  <div class="flex flex-row gap-x-16 renks">
                    <div class="flex flex-col text-center justify-center items-center"
                      v-for="(color, index) in colorType" :key="index">
                      {{ color }}
                      <label class="switch">
                        <input type="checkbox" :value="color" v-model="selectedColor" />
                        <span class="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div class="flex flex-col w-full items-center gap-y-2">
                    <vs-input class="w-8/12" placeholder="Pant Değeri" v-model="pantValue" maxlength="10" />
                    <div class="text-danger w-full pr-4" style="text-align: center" v-if="validateErrors.colorList">
                      {{ validateErrors.colorList }}
                    </div>
                    <vs-button class="w-8/12 text-center items-center justify-center" color="dark" type="gradient"
                      @click="addColor" :disabled="!(pantValue)">
                      <div class="flex items-center justify-center gap-x-2">
                        <span class="material-icons text-gray-400">opacity</span>
                        <span> Pant Ekle </span>
                      </div>
                    </vs-button>
                  </div>
                  <div class="w-8/12 flex flex-row" v-if="selectedColor.length > 0">
                    <table class="w-full" id="colorList">
                      <tr>
                        <td>Sıra</td>
                        <td colspan="2">Renk</td>
                      </tr>
                      <tr v-for="(color, index) in selectedColor">
                        <td>{{ index + 1 }}</td>
                        <td>{{ color }}</td>
                        <td class="text-right">
                          <vs-button color="danger" class="justify-self-end" type="gradient" @click="deleteColor(index)"
                            style="width: 50px;height: 50px;display:flex;justify-content: center;">
                            <span class="material-icons text-gray-400">delete_forever</span>
                          </vs-button>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Baskı Alan Oranı" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div class="flex flex-col w-full justify-center items-center gap-y-2">
                  <vs-input class="inputx" placeholder="Baskı Alan Oranını Giriniz" />
                </div>
              </form>
            </tab-content>
            <tab-content title="Yaldız Seçenekleri" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div class="w-full flex flex-col items-center gap-y-8">
                  <div class="flex flex-col items-center">
                    <label>Yaldız Yok/Var</label>
                    <vs-switch v-model="yaldiz" style="width: 100px;" />
                  </div>
                  <div class="flex flex-row gap-x-6" v-if="yaldiz">
                    <vs-radio v-model="yaldizSicaklik" vs-value="Soğuk">Soğuk</vs-radio>
                    <vs-radio v-model="yaldizSicaklik" vs-value="Sıcak">Sıcak</vs-radio>
                  </div>
                  <div v-if="yaldiz && yaldizSicaklik">
                    <vs-select class="w-full" label="Yaldız Rengi Seç" v-model="selectedCustomers" autocomplete
                      v-validate="'required'" name="company_select" :iconClear="'open'" :noData="'Veri Yok'">
                      <vs-select-item :key="index" :value="item" v-for="(item, index) in yaldizList" :text="item" />
                    </vs-select>
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Serigraf Seçenekleri" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div class="flex flex-col items-center">
                  <label>Serigraf Yok/Var</label>
                  <vs-switch v-model="serigrafVarYok" style="width: 100px;" />
                </div>
                <div class="flex flex-col mt-8 gap-y-6 justify-center items-center" v-if="serigrafVarYok">
                  <div class="w-6/12">
                    <div class="flex flex-row w-full mb-4 justify-center">
                      <h3> Mikron</h3>
                    </div>
                    <div class="flex flex-row w-full justify-center gap-x-6">
                      <vs-radio v-model="selectedMikron" vs-value="8">8</vs-radio>
                      <vs-radio v-model="selectedMikron" vs-value="10">10</vs-radio>
                      <vs-radio v-model="selectedMikron" vs-value="12">12</vs-radio>
                    </div>
                    <div class="flex flex-row w-full justify-center mb-4 mt-8">
                      <h3>Renk</h3>
                    </div>
                    <div class="flex flex-row w-full justify-center gap-x-6">
                      <vs-radio v-model="selectedSerigraf" vs-value="C">C</vs-radio>
                      <vs-radio v-model="selectedSerigraf" vs-value="M">M</vs-radio>
                      <vs-radio v-model="selectedSerigraf" vs-value="Y">Y</vs-radio>
                      <vs-radio v-model="selectedSerigraf" vs-value="K">K</vs-radio>
                      <vs-radio v-model="selectedSerigraf" vs-value="Pant">Pant</vs-radio>
                      <vs-radio v-model="selectedSerigraf" vs-value="Beyaz">Beyaz</vs-radio>
                    </div>
                  </div>
                  <div v-if="selectedSerigraf == 'Pant'" class="w-full flex justify-center">
                    <vs-input class="inputx w-8/12" placeholder="Pant Değerini Giriniz" v-model="serigrafPant" />
                  </div>
                  <div class="flex flex-col w-full justify-center items-center gap-y-2">
                    <vs-button color="danger" type="gradient" class="w-8/12" icon-pack="feather" icon="icon-star"
                      :disabled="!(selectedMikron && selectedSerigraf && selectedSerigraf !== 'Pant' || selectedMikron && selectedSerigraf && selectedSerigraf == 'Pant' && serigrafPant)"
                      @click="addSerigraf">Serigraf
                      Ekle</vs-button>
                  </div>
                  <div class="w-8/12 flex flex-row" v-if="selectedColor.length > 0">
                    <table class="w-full" id="colorList">
                      <tr>
                        <td>Sıra</td>
                        <td>Serigraf</td>
                        <td colspan="2">Mikron</td>
                      </tr>
                      <tr v-for="(serigraf, index) in serigrafList">
                        <td>{{ index + 1 }}</td>
                        <td>{{ serigraf.serigraf }}</td>
                        <td>{{ serigraf.mikron }}</td>
                        <td class="text-right">
                          <vs-button color="danger" class="justify-self-end" type="gradient"
                            @click="deleteSerigraf(index)"
                            style="width: 50px;height: 50px;display:flex;justify-content: center;">
                            <span class="material-icons text-gray-400">delete_forever</span>
                          </vs-button>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Embos" class="mb-5 min-h-max" icon="feather icon-tag" :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div>
                  <div class="flex flex-col items-center">
                    <label>Embos Yok/Var</label>
                    <vs-switch v-model="embos" style="width: 100px;" />
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Gofre" class="mb-5 min-h-max" icon="feather icon-tag" :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div>
                  <div class="flex flex-col items-center">
                    <label>Gofre Yok/Var</label>
                    <vs-switch v-model="gofre" style="width: 100px;" />
                  </div>
                </div>
              </form>
            </tab-content>
            <tab-content title="Lak Özellikleri" class="mb-5 min-h-max" icon="feather icon-tag"
              :before-change="() => true">
              <form data-vv-scope="step-4-3" autocomplete=" off">
                <div class="flex justify-center w-full flex-col gap-y-6 items-center">
                  <div class="flex w-8/12">
                    <vs-select class="w-full" label="Lak Seç" v-model="selectedLak" autocomplete name="company_select"
                      :iconClear="'open'" :noData="'Veri Yok'">
                      <vs-select-item :key="index" :value="item" :text="item" v-for="(item, index) in lakList" />
                    </vs-select>
                  </div>
                  <div class="flex w-8/12 justify-between" v-if="selectedLak && selectedLak !== 'Lak Yok'">
                    <vs-radio v-model="lakType" vs-value="Parlak Lak">Parlak Lak</vs-radio>
                    <vs-radio v-model="lakType" vs-value="Mat Lak">Mat Lak</vs-radio>
                    <vs-radio v-model="lakType" vs-value="Ribon Lak">Ribon Lak</vs-radio>
                  </div>
                  <div class="flex w-8/12" v-if="selectedLak == 'Lak Yok'">
                    <vs-select class="w-full" label="Lak Seç" v-model="selectedSelefon" autocomplete
                      name="company_select" :iconClear="'open'" :noData="'Veri Yok'">
                      <vs-select-item :key="index" :value="item" :text="item" v-for="(item, index) in selefonList" />
                    </vs-select>
                  </div>
                </div>
              </form>
            </tab-content>
          </form-wizard>
        </vs-tab>
      </vs-tabs>
    </div>
  </vx-card>
</template>
<script>
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { mapGetters } from "vuex/dist/vuex.common.js";
import pencilSvg from "@/assets/images/svg/pencil.svg";
import provaSvg from "@/assets/images/svg/prova.svg";
import repeatSvg from "@/assets/images/svg/repeat.svg";
import revisionSvg from "@/assets/images/svg/revision.svg";
import yeniEtiketSvg from "@/assets/images/svg/yenietiket.svg";
import oppSvg from "@/assets/images/svg/opp.svg";
import tagSvg from "@/assets/images/svg/order.svg";
import sleeveSvg from "@/assets/images/svg/sleeve.svg";
import baskiliSvg from "@/assets/images/svg/baskili.svg";
import baskisizSvg from "@/assets/images/svg/baskisiz.svg";
import boxSvg from "@/assets/images/svg/box.svg";
import boxesSvg from "@/assets/images/svg/boxes.svg";
import boxteamSvg from "@/assets/images/svg/boxteam.svg";
import sarim1 from "@/assets/images/sarim1.svg";
import sarim2 from "@/assets/images/sarim2.svg";
import sarim3 from "@/assets/images/sarim3.svg";
import sarim4 from "@/assets/images/sarim4.svg";
import sarim5 from "@/assets/images/sarim5.svg";
import sarim6 from "@/assets/images/sarim6.svg";
import sarim7 from "@/assets/images/sarim7.svg";
import sarim8 from "@/assets/images/sarim8.svg";
import sarima from "@/assets/images/sarima.svg";
import sarimb from "@/assets/images/sarimb.svg";

// For custom error message
import { Validator } from "vee-validate";
import fileUploadStore from "../../store/FileUploadStore/fileUploadStore";

const dict = {
  custom: {
    company_name: {
      required: "Müşteri adı alanı zorunludur",
      alpha_spaces: "Müşteri Adı Numara ve Özel Karakter İçeremez",
      max: `Müşteri adı 100 karakterden fazla olamaz`,
      min: "Minumum 3 karakter girilmelidir",
    },
    email: {
      required: "Email alanı zorunludur",
      email: "Lütfen geçerli bir email adresi giriniz",
      max: `Email 50 karakterden fazla olamaz`,
    },
    adres1: {
      required: "Adres bilgisi zorunludur",
      max: "Adres bilgisi 50 karakterden fazla olamaz",
    },
    phone_number: {
      required: "Telefon bilgisi zorunludur",
      phone_rule: "Telefon numarası 0 ile başlayamaz ve 10 haneli olmalıdır",
    },
    vade: {
      required: "Vade bilgisi zorunludur",
    },
    price: {
      required: "Para birimi bilgisi zorunludur ",
    },
    company_select: {
      required: "Müşteri seçilmeli veya eklenmelidir",
    },
    vergi_no: {
      required: "Vergi no bilgisi zorunludur",
      max: "Vergi Numarası 10 Haneli olmalıdır",
      min: "Vergi Numarası 10 Haneli olmalıdır",
    },
    selected_contact: {
      required: "Kontakt bilgisi zorunludur",
    },
    contactPhoneNumber: {
      required: "Telefon bilgisi zorunludur",
      phone_rule: "Telefon numarası 0 ile başlayamaz ve 10 haneli olmalıdır",
    }, contactEmail: {
      required: "Email alanı zorunludur",
      email: "Lütfen geçerli bir email adresi giriniz",
      max: `Email 50 karakterden fazla olamaz`,
    },

  },
};

// register custom messages
Validator.localize("en", dict);

export default {
  data() {
    return {
      selectedSelefon: null,
      selefonList: ["Parlak Selefon", "Mat Selefon", "Soft Touch Selefon", "Pilike Selefon", "Selefon Yok"],
      lakType: null,
      lakList: ["Full Lak", "Parsiyel Lak", "Lak Yok", "Dijitalde basılan MET veya Koyu Zemin ise Kalın Lak Atılacak."],
      selectedLak: null,
      gofre: null,
      embos: false,
      serigrafVarYok: false,
      selectedMikron: null,
      serigrafPant: null,
      selectedSerigraf: null,
      serigrafList: [],
      yaldizList: ["Gümüş Yaldız", "Altın Yaldız", "Rose Yaldız", "4.seçenek"],
      yaldizSicaklik: "",
      yaldiz: false,
      selectedColor: [],
      deleteTeklifEvrakNo: null,
      deleteTeklifDialog: false,
      fileReady: false,
      fileType: null,
      filePath: [],
      selectedFile: null,
      uploadInterval: null,
      uploadProgress: null,
      pantValue: null,
      selectedColorType: null,
      colorType: ["C", "M", "Y", "K", "Beyaz", "Beyaz Sleeve"],
      labelDirection: null,
      sarim1: sarim1,
      sarim2: sarim2,
      sarim3: sarim3,
      sarim4: sarim4,
      sarim5: sarim5,
      sarim6: sarim6,
      sarim7: sarim7,
      sarim8: sarim8,
      sarima: sarima,
      sarimb: sarimb,
      sarimList1: [
        { name: "A", src: sarima },
        { name: "1", src: sarim1 },
        { name: "2", src: sarim2 },
        { name: "3", src: sarim3 },
        { name: "4", src: sarim4 },
      ],
      sarimList2: [
        { name: "B", src: sarimb },
        { name: "5", src: sarim5 },
        { name: "6", src: sarim6 },
        { name: "7", src: sarim7 },
        { name: "8", src: sarim8 },
      ],
      gapiLoaded: false,
      searchOffer: null,
      isNewOffer: false,
      teklifAciklama: null,
      hammaddeKodList: [],
      hammaddeVisible: true,
      hammaddeRow: [],
      hammaddeCount: 1,
      hammadde: {
        type: null,
        gk1: null,
        gk2: null,
        gk3: null,
        gk4: null,
        gk5: null,
        gk6: null,
      },
      customerFormWizard: 0,
      tagInfoFormWizard: 0,
      printSpecFormWizard: 0,
      multiply: [],
      enBoy: false,
      printTypeUnits: 0,
      labelPrintType: [
        {
          ad: "Tek",
          img: boxSvg,
        },
        {
          ad: "Takım",
          img: boxesSvg,
        },
        {
          ad: "Çoklu",
          img: boxteamSvg,
        },
      ],
      selectedLabel: {
        design: null,
        orderQuantity: 0,
        label: null,
        labelPrint: null,
        printType: null,
      },
      isHovered: false,
      design: [
        {
          ad: "Yeni",
          img: yeniEtiketSvg,
        },
        {
          ad: "Dış Revize",
          img: pencilSvg,
        },
        {
          ad: "İç Revize",
          img: revisionSvg,
        },
        {
          ad: "RPT",
          img: repeatSvg,
        },
        {
          ad: "Prova",
          img: provaSvg,
        },
      ],
      label: [
        {
          ad: "Etiket",
          img: tagSvg,
        },
        {
          ad: "Sleeve",
          img: sleeveSvg,
        },
        {
          ad: "OPP",
          img: oppSvg,
        },
      ],
      isLabelPrint: [
        {
          ad: "Baskılı",
          img: baskiliSvg,
        },
        {
          ad: "Baskısız",
          img: baskisizSvg,
        },
      ],
      isEdit: false,
      selectedAddress: null,
      newAddressName: null,
      newAddress: null,
      activeTab: 0,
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
        vergiNo: null,
      },
      contact: { fullName: null, email: null, phoneNumber: null },
    };
  },
  methods: {
    addSerigraf() {
      if (this.selectedSerigraf !== 'Pant') {
        this.serigrafList.push({ serigraf: this.selectedSerigraf, mikron: this.selectedMikron })
      }
      else {
        this.serigrafList.push({ serigraf: this.serigrafPant, mikron: this.selectedMikron })
      }
      this.selectedMikron = null
      this.selectedSerigraf = null
      this.serigrafPant = null
    },
    async acceptDeleteTeklif() {
      await this.$store.dispatch("teklifToplamaStore/deleteEvrak", { DocNo: this.deleteTeklifEvrakNo }).then((res) => {
        this.$store.dispatch("teklifToplamaStore/fetchTeklif")
        this.$vs.notify(res.success)
      })
      this.deleteTeklifEvrakNo = null
    },
    deleteTeklif(item) {
      console.log('item :>> ', item);
      this.deleteTeklifEvrakNo = item.EVRAKNO
      this.deleteTeklifDialog = true
    },
    printSpecChange(activeTabIndex) {

      if (activeTabIndex == 1) {

        this.$nextTick(() => {
          this.$store.dispatch("teklifToplamaStore/fetchFileInfo")
            .then((res) => {
              this.filePath = [res[res.length - 1]]
              this.$store.dispatch("teklifToplamaStore/fetchFileUrl", res[res.length - 1].FULLFILENAME)
            }).catch((e) => {
            })
        });
      }
    },
    detectFileType(fileName) {
      if (fileName[0] && fileName[0].FULLFILENAME) {
        const extension = fileName[0].FULLFILENAME ? fileName[0].FULLFILENAME.split(".").pop().toLowerCase().trim() : "";
        if (["jpg", "jpeg", "png", "gif"].includes(extension)) {
          return "image";
        } else if (extension === "pdf") {
          return "pdf";
        } else if (["doc", "docx"].includes(extension)) {
          return "word";
        } else {
          return "unknown";
        }
      }
      else {
        return "unknown"
      }
    },
    resetUrl() {
      this.$store.dispatch("fileUploadStore/deleteFile", this.filePath[0].FULLFILENAME).then((res) => {
        this.$store.commit("fileUploadStore/resetUrl");
        this.selectedFile = null;
        this.fileType = null;
        this.filePath = []
      }).catch((e) => {
        console.log('e :>> ', e);
      })
    },
    async handleFileUpload() {
      this.fileReady = true
      this.$nextTick(() => {
        this.$vs.loading({
          container: '#fileReady',
          scale: 0.4
        })
      });
      await this.$store.dispatch("signalRStore/startUploadHub");
      await this.$store.dispatch("signalRStore/listenUpload");
      if (!this.selectedFile) {
        return;
      }
      try {
        await this.$store
          .dispatch("fileUploadStore/uploadFile", {
            file: this.selectedFile,
            appKey: "TeklifEtiket",
          })
          .then((res) => {
            this.filePath =
              [
                {
                  TRNUM: "",
                  FULLFILENAME: res.filePath
                }
              ];
          });
      } catch (error) {
        console.error("Upload failed:", error);
      }
    },
    onFileSelected(event) {
      this.selectedFile = event.target.files[0];

    },
    deleteColor(index) {
      this.selectedColor.splice(index, 1);
    },
    deleteSerigraf(index) {
      this.serigrafList.splice(index, 1)
    },
    addColor() {
      this.selectedColor.push(this.pantValue);
      this.pantValue = null;
    },
    getHammaddeName(kod) {
      // return this.getHammaddeList.find((hammadde) => {
      //   return hammadde.KOD == kod
      // }).AD
    },
    async saveHammadde() {
      this.$store.dispatch("teklifToplamaStore/addHammeddeMacro", {
        hammadde: this.hammaddeRow,
      });
      this.printSpecFormWizard = 0;
      this.activeTab += 1;
    },
    async addHammaddeRow() {
      await this.$store
        .dispatch("teklifToplamaStore/saveHammadde", { ...this.hammadde })
        .then((response) => {
          this.hammaddeKodList.push(response[0]);
          this.hammaddeRow.push({
            ...this.hammadde,
            TRNUM: "",
            STOK00_KOD: response[0].KOD,
            STOK00_KOD_AD: response[0].AD,
          });
          // this.$store.dispatch("teklifToplamaStore/addHammeddeMacro", { hammadde: { ...this.hammadde }, kodAd: response[0] })
          this.resetGkList();
          this.hammaddeVisible = false;
          this.$vs.notify({
            color: "success",
            text: "İşlem Başarılı...",
            position: "bottom-center",
          });
        })
        .catch(() => {
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Hata",
            position: "top-center",
          });
        });
    },
    hammaddeDec(index) {
      this.hammaddeCount--;
      this.hammaddeVisible = false;
      this.hammaddeRow.splice(index, 1);
      this.hammaddeKodList.splice(index, 1);
    },
    canSave() {
      if (
        this.hammadde.type !== null &&
        this.hammadde.gk1 !== null &&
        this.hammadde.gk2 !== null &&
        this.hammadde.gk3 !== null &&
        this.hammadde.gk4 !== null &&
        this.hammadde.gk5 !== null &&
        this.hammadde.gk6 !== null
      ) {
        return true;
      }
    },
    addHammadde() {
      if (
        this.hammaddeCount == 0 ||
        this.hammaddeCount == this.hammaddeRow.length
      ) {
        this.hammaddeCount++;
        this.resetGkList();
        this.hammaddeVisible = true;
      }
    },
    resetGkList() {
      this.$store.commit("teklifToplamaStore/resetAllGkList");
      this.hammadde.type = null;
      this.hammadde.gk1 = null;
      this.hammadde.gk2 = null;
      this.hammadde.gk3 = null;
      this.hammadde.gk4 = null;
      this.hammadde.gk5 = null;
      this.hammadde.gk6 = null;
    },
    newOffer() {
      this.activeTab = 1;
      this.isNewOffer = true;
      if (this.isNewOffer) {
        setTimeout(() => {
          this.$refs.customerInfo.reset();
        }, 300);
        (this.selected = {
          companyName: null,
          email: null,
          priceUnits: null,
          phoneNumber: null,
          adres1: "",
          adres2: "",
          adres3: "",
          vade: null,
          vergiNo: null,
        }),
          (this.teklifAciklama = null);
        this.selectedCustomers = null;
        this.selectedAddress = null;
        this.$store.commit("teklifToplamaStore/resetEvrak");
      }
    },
    goTabForm() {
      this.activeTab -= 1;
      if (this.activeTab == 1) {
        setTimeout(() => {
          // this.$refs.customerInfo.activateTab(2)
          this.$refs.customerInfo.tabs[0].checked = true; // 1. aşama tamamlandı
          this.$refs.customerInfo.tabs[1].checked = true; // 2. aşama tamamlandı
          this.$refs.customerInfo.tabs[2].checked = true;
        }, 1);
      }
      if (this.activeTab == 2) {
        setTimeout(() => {
          this.$refs.tagInfo.tabs[0].checked = true;
          this.$refs.tagInfo.tabs[1].checked = true;
          this.$refs.tagInfo.tabs[2].checked = true;
          this.$refs.tagInfo.tabs[3].checked = true;
          this.$refs.tagInfo.tabs[4].checked = true;
        }, 1);
        if (this.selectedLabel.printType == "Çoklu") {
          this.$store
            .dispatch("teklifToplamaStore/fetchHammaddeEnBoy")
            .then((res) => {
              this.multiply = res.data;
              this.printTypeUnits = res.data.length;
            })
            .catch((e) => {
            });
        }
      }
      if (this.activeTab == 3) {
        this.$store
          .dispatch("teklifToplamaStore/getTeklifHammadde")
          .then((data) => {
            this.hammaddeCount = 0;
            this.hammaddeKodList = [];
            this.hammaddeRow = [];
            let count = 0;
            data.data.forEach((row) => {
              count++;
              this.hammaddeKodList.push({
                AD: row.AD,
                KOD: row.STOK00_KOD,
              });
              this.hammaddeRow.push({
                STOK00_KOD: row.STOK00_KOD,
                STOK00_KOD_AD: row.AD,
                TRNUM: row.TRNUM,
                gk1: row.GK_1,
                gk2: row.GK_2,
                gk3: row.GK_3,
                gk4: row.GK_4,
                gk5: row.GK_5,
                gk6: row.GK_6,
              });
            });
            this.hammaddeCount += count;
            this.$vs.loading.close("#hammadde-loading > .con-vs-loading");
          });
      }
    },
    async getCustomerWithCode(code) {
      return new Promise(async (resolve, reject) => {
        this.$store
          .dispatch("teklifToplamaStore/fetchCustomerWithCode", code)
          .then((response) => {
            resolve(response);
          });
      });
    },
    async getTeklif(item) {
      this.$store.commit("fileUploadStore/resetUrl");
      const firstStep = Number(item.ADIM.charAt(0));
      const secondStep = Number(item.ADIM.charAt(2));
      this.customerFormWizard = 2;
      this.tagInfoFormWizard = firstStep > 2 ? 4 : secondStep - 1;
      this.printSpecFormWizard = secondStep > 1 ? secondStep - 1 : secondStep;

      if (firstStep === 2 || firstStep === 3 || firstStep === 4) {
        await this.processCustomer(item);
        this.activeTab = firstStep;

        this.hammaddeRow = [];
        this.hammaddeCount = 0;
        this.hammaddeKodList = [];
        this.filePath = [];
        this.fileType = null

        this.selectedLabel = {
          design: item.TASARIM.trim(),
          label: item.ETIKETCINSI.trim(),
          labelPrint: item.ETIKETGORSEL.trim(),
          orderQuantity: String(item.ADET).trim(),
          printType: item.ETIKETBASKIMONTAJ.trim(),
        };

        // this.$vs.loading({
        //   container: '#hammadde-loading',
        //   scale: 0.6
        // })

        if (firstStep === 2 && secondStep > 1) {
          for (let index = 0; index < secondStep; index++) {
            this.$nextTick(() => {
              if (this.$refs.tagInfo) {
                for (let index = 0; index < secondStep; index++) {
                  this.$refs.tagInfo.tabs[index].checked = true;
                }
              }
            });
            // this.$refs.tagInfo.tabs[index].checked = true;
          }
        }
        if (firstStep == 3) {
          this.$store
            .dispatch("teklifToplamaStore/getTeklifHammadde")
            .then((data) => {
              let count = 0;
              data.data.forEach((row) => {
                count++;
                this.hammaddeKodList.push({
                  AD: row.AD,
                  KOD: row.STOK00_KOD,
                });
                this.hammaddeRow.push({
                  STOK00_KOD: row.STOK00_KOD,
                  STOK00_KOD_AD: row.AD,
                  TRNUM: row.TRNUM,
                  gk1: row.GK_1,
                  gk2: row.GK_2,
                  gk3: row.GK_3,
                  gk4: row.GK_4,
                  gk5: row.GK_5,
                  gk6: row.GK_6,
                });
              });
              this.hammaddeCount += count;
              this.$vs.loading.close("#hammadde-loading > .con-vs-loading");
            });
        }
        if (firstStep == 4) {
          if (secondStep == 0) {
            this.printSpecChange(1)
          }
          this.$nextTick(() => {
            for (let index = 0; index < secondStep; index++) {
              this.$refs.printSpec.tabs[index].checked = true;
            }
          })
        }
      }
    },





    async processCustomer(item) {
      await this.getCustomerWithCode(item.CARIKOD).then(async (response) => {
        this.selectedCustomers = response[0];
        this.$store.commit("teklifToplamaStore/setEvrakNo", item.EVRAKNO);
        console.log(item.EVRAKNO)
        await this.$store.dispatch(
          "teklifToplamaStore/getContacts",
          this.selectedCustomers.KOD
        );
        this.selectedContact = item.KONTAKTEVRAKNO.trim();
        await this.$store.dispatch(
          "teklifToplamaStore/fetchAdress",
          this.selectedCustomers.KOD
        );
        this.selectedAddress = { EVRAKNO: item.ADRESEVRAKNO };
      });
    },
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
      if (
        this.selectedAddress &&
        this.selectedAddress.EVRAKNO == address.EVRAKNO
      ) {
        this.selectedAddress = null;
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
          position: "bottom-right",
        });
      } else {
        if (this.newAddress !== null && this.newAddressName !== null) {
          try {
            this.$vs.loading({
              container: "#step-3-loading",
              scale: 0.6,
            });
            await this.$store.dispatch("teklifToplamaStore/addAdress", {
              ad: this.newAddressName,
              adres: this.newAddress,
              kod: this.selectedCustomers.KOD,
            });
            this.$vs.notify({
              title: "Başarılı",
              text: "Adres Başarıyla Eklendi",
              color: "success",
              position: "bottom-right",
            });
            this.newAddress = null;
            this.newAddressName = null;
            this.$store.dispatch(
              "teklifToplamaStore/fetchAdress",
              this.selectedCustomers.KOD
            );
            this.$vs.loading.close("#step-3-loading > .con-vs-loading");
          } catch (error) {
            this.$vs.loading.close("#step-3-loading > .con-vs-loading");
            this.$vs.notify({
              title: "Hata",
              text: "Adres Eklenemedi",
              color: "danger",
              position: "bottom-right",
            });
          }
        } else {
          this.$vs.notify({
            title: "Hata",
            text: "Lütfen Tüm Alanları Doldurunuz",
            color: "danger",
            position: "bottom-right",
          });
        }
      }
    },
    search(event) {
      if (event.target.value.length > 3) {
        this.$store.dispatch(
          "teklifToplamaStore/fetchGetCustomers",
          event.target.value
        );
      } else {
        this.$store.commit("teklifToplamaStore/resetCustomers");
      }
    },
    goToTab(index) {
      this.activeTab = index;
    },
    validateStep1() {
      this.$vs.loading({
        container: "#step-1-loading",
        scale: 0.6,
      });
      return new Promise((resolve, reject) => {
        this.$validator.validateAll("step-1").then((result) => {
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
                VERGINO: this.selected.vergiNo,
              };
              this.$store
                .dispatch("teklifToplamaStore/addPotentialCustomer", json)
                .then((data) => {
                  try {
                    this.cariType = false;
                    this.isEdit = false;
                    this.selectedCustomers = data.data;
                    this.$store.dispatch(
                      "teklifToplamaStore/getContacts",
                      this.selectedCustomers.KOD
                    );
                    this.selectedContact = null;
                    this.$vs.loading.close("#step-1-loading > .con-vs-loading");
                    resolve(true);
                  } catch (error) { }
                })
                .catch((e) => {
                  console.error(e);
                  reject("correct all values");
                });
            } else {
              this.$store.dispatch(
                "teklifToplamaStore/getContacts",
                this.selectedCustomers.KOD.trim()
              );
              this.selectedContact = null;
              this.$vs.loading.close("#step-1-loading > .con-vs-loading");
              resolve(true);
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce(
              (acc, error) => {
                acc[error.field] = error.msg;
                this.$vs.loading.close("#step-1-loading > .con-vs-loading");
                return acc;
              },
              {}
            );
            reject("correct all values");
          }
        });
      });
    },
    validateStep2() {
      this.$vs.loading({
        container: "#step-2-loading",
        scale: 0.6,
      });
      return new Promise((resolve, reject) => {
        this.$validator.validateAll("step-2").then(async (result) => {
          if (result) {
            if (this.contactType) {
              var payload = {
                AD_SOYAD: this.contact.fullName,
                SIRKET_EMAIL_1: this.contact.email,
                IS_TELEFONU: this.contact.phoneNumber,
                SIRKET_CH_KODU: this.selectedCustomers.KOD,
              };
              await this.$store
                .dispatch("teklifToplamaStore/addContact", payload)
                .then(async (data) => {
                  try {
                    this.contactType = false;

                    await this.$store.dispatch(
                      "teklifToplamaStore/getContacts",
                      this.selectedCustomers.KOD.trim()
                    );
                    this.selectedContact = data.data.trim();

                    this.$vs.loading.close("#step-2-loading > .con-vs-loading");
                  } catch (error) {
                    console.log(error);
                  }
                })
                .catch((e) => {
                  console.error(e);
                  this.$vs.loading.close("#step-2-loading > .con-vs-loading");
                });
              reject("correct all values");
              this.$vs.loading.close("#step-2-loading > .con-vs-loading");
            } else {
              this.$vs.loading.close("#step-2-loading > .con-vs-loading");
              this.$store.dispatch(
                "teklifToplamaStore/fetchAdress",
                this.selectedCustomers.KOD
              );
              resolve(true);
            }
          } else {
            this.validateErrors = this.$validator.errors.items.reduce(
              (acc, error) => {
                acc[error.field] = error.msg;
                this.$vs.loading.close("#step-2-loading > .con-vs-loading");
                return acc;
              },
              {}
            );
            reject("correct all values");
          }
        });
        console.log(this.$refs);
      });
    },
    validateStep3() {
      return new Promise(async (resolve, reject) => {
        // selectedadress kontrolü
        if (!this.selectedAddress) {
          this.$vs.loading.close("#step-3-loading > .con-vs-loading");
          this.validateErrors = { selectedadress: "Adres seçilmelidir." };
          reject("correct all values");
          return;
        } else {
          await this.$store.dispatch("teklifToplamaStore/addTeklif", {
            EVRAKNO: this.getEvrak,
            ADIM: "2-1",
            CARIKOD: this.selectedCustomers.KOD,
            KONTAKTEVRAKNO: this.selectedContact,
            ADRESEVRAKNO: this.selectedAddress.EVRAKNO,
            ACIKLAMA: this.teklifAciklama,
            STATU: "Taslak"
          });
          this.validateErrors = {};
          this.$vs.notify({
            title: "Başarılı",
            text: "",
            color: "success",
            position: "bottom-right",
          });
          this.activeTab = 2;
          setTimeout(() => {
            this.resetCusInfoTab();
          }, 300);
          this.$store.dispatch("teklifToplamaStore/fetchTeklif");
          resolve(true);
        }
      });
    },
    resetCusInfoTab() {
      if (this.isNewOffer) {
        this.$refs.tagInfo.tabs[0].checked = false;
        this.$refs.tagInfo.tabs[1].checked = false;
        this.$refs.tagInfo.tabs[2].checked = false;
        this.$refs.tagInfo.tabs[3].checked = false;
        this.$refs.tagInfo.tabs[4].checked = false;
        this.selectedLabel = {
          design: null,
          orderQuantity: 0,
          label: null,
          labelPrint: null,
          printType: null,
        };
      }
    },
    validateStep21() {
      return new Promise((resolve, reject) => {
        if (this.selectedLabel.design == null) {
          this.validateErrors = { design: "Tasarım seçilmelidir." };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "2-2",
            EVRAKNO: this.getEvrak,
            TASARIM: this.selectedLabel.design,
          });
          this.validateErrors = {};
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
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "2-3",
            EVRAKNO: this.getEvrak,
            ADET: this.selectedLabel.orderQuantity,
          });
          this.validateErrors = {};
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
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "2-4",
            EVRAKNO: this.getEvrak,
            ETIKETCINSI: this.selectedLabel.label,
          });
          this.validateErrors = {};
          resolve(true);
        }
      });
    },
    validateStep24() {
      return new Promise((resolve, reject) => {
        if (!this.selectedLabel.labelPrint) {
          this.validateErrors = {
            labelPrint: "Etiket Görseli Bilgisi Zorunldur.",
          };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "2-5",
            EVRAKNO: this.getEvrak,
            ETIKETGORSEL: this.selectedLabel.labelPrint,
          });
          this.validateErrors = {};
          resolve(true);
        }
      });
    },
    validateStep25() {
      return new Promise((resolve, reject) => {
        if (this.selectedLabel.printType) {
          if (this.selectedLabel.printType == "Çoklu") {
            if (this.printTypeUnits > 0) {
              if (this.multiply) {
                const validate = this.multiply.find((multiply) => {
                  if (multiply.EN == "" || multiply.BOY == "") {
                    return true;
                  } else {
                    return false;
                  }
                });
                if (validate) {
                  this.validateErrors = {
                    multiply: "En boy alanlarının hepsi doldurulmalıdır.",
                  };
                  reject("correct all values");
                } else {
                  this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
                    ADIM: "3-0",
                    EVRAKNO: this.getEvrak,
                    ETIKETBASKIMONTAJ: this.selectedLabel.printType,
                    SATIRLAR: this.multiply,
                  });
                  this.validateErrors = {};
                  resolve(true);
                  this.activeTab = 3;
                }
              } else {
                this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
                  ADIM: "3-0",
                  EVRAKNO: this.getEvrak,
                  ETIKETBASKIMONTAJ: this.selectedLabel.printType,
                });
                this.validateErrors = {};
                resolve(true);
                this.activeTab = 3;
              }
            } else {
              this.validateErrors = { printType: "Lütfen Adet Giriniz" };
              reject("correct all values");
            }
          } else {
            this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
              ADIM: "3-0",
              EVRAKNO: this.getEvrak,
              ETIKETBASKIMONTAJ: this.selectedLabel.printType,
            });
            this.validateErrors = {};
            resolve(true);
            this.activeTab = 3;
          }
        } else {
          this.validateErrors = {
            printType: "Lütfen baskı montaj tipini seçiniz.",
          };
          reject("correct all values");
        }
      });
    },
    validateStep40() {
      return new Promise((resolve, reject) => {
        if (false) {
          this.validateErrors = {
            filePath: "Etiket Görseli Zorunludur",
          };
          reject("correct all values");
        }
        else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "4-1",
            EVRAKNO: this.getEvrak,
            dokumanlar: this.filePath,
          });
          this.validateErrors = {};
          resolve(true);
        }
      });
    },
    validateStep41() {
      return new Promise((resolve, reject) => {
        if (!this.labelDirection) {
          this.validateErrors = {
            labelDirection: "Etiket Sarım Yönü Zorunludur",
          };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "4-2",
            EVRAKNO: this.getEvrak,
            ETIKETSARIMYONU: this.labelDirection,
          });
          this.validateErrors = {};
          resolve(true);
        }
      });
    },
    validateStep42() {
      return new Promise((resolve, reject) => {
        if (this.selectedColor.length < 1) {
          this.validateErrors = { colorList: "Renk Bilgisi Eklenmelidir" };
          reject("correct all values");
        } else {
          this.$store.dispatch("teklifToplamaStore/addTeklifStep", {
            ADIM: "4-3",
            EVRAKNO: this.getEvrak,
            renksatirlari: this.colorList,
          });
          this.validateErrors = {};
          resolve(true);
        }
      });
    },
  },
  components: {
    FormWizard,
    TabContent,
  },
  mounted() {
    this.$store.dispatch("teklifToplamaStore/paraBirimleriniGetir");
    this.$store.dispatch("teklifToplamaStore/vadeGetir");
    this.$validator.extend("phone_rule", {
      validate(value) {
        return value.length === 10 && !value.startsWith("0");
      },
      message:
        "Telefon numarası 10 karakter uzunluğunda olmalı ve 0 ile başlamamalıdır.",
    });
    this.$validator.attach({
      name: "new_adress_name",
      rules: "required",
    });
    this.$validator.attach({
      name: "new_adress",
      rules: "required",
    });
    this.$store.dispatch("teklifToplamaStore/fetchTeklif");
    this.$store.dispatch("teklifToplamaStore/fetchHammadde");
  },
  computed: {
    uploadPercentage() {
      // return this.$store.getters["yourGetterForUploadProgress"];
    },
    getItemText() {
      return (item) => {
        if (!item.isSelected) {
          if (item.TIP == "Mevcut") {
            return item.AD;
          } else {
            return `<span style='font-weight:bold'>${item.AD}</span><span style='color:red'>  (Potansiyel Müşteri)</span>`;
          }
        } else {
          return item.AD;
        }
      };
    },
    ...mapGetters("teklifToplamaStore", [
      "getCustomers",
      "getParaBirimleri",
      "getVade",
      "getContacts",
      "getAllAdress",
      "getEvrak",
      "getTeklifList",
      "getHammaddeList",
      "getGk1List",
      "getGk2List",
      "getGk3List",
      "getGk4List",
      "getGk5List",
      "getGk6List",
    ]),
    ...mapGetters("fileUploadStore", ["getPercentage", "getFileUrl"]),
    isActive() {
      return (address) => {
        if (
          this.selectedAddress &&
          this.selectedAddress.EVRAKNO == address.EVRAKNO
        ) {
          return "background-color:black!important;color:white";
        } else {
          return "background-color:white!important;color:black";
        }
      };
    },
    shouldDisplay() {
      return !this.isEdit && !this.cariType;
    },
    gradientStyle() {
      return (deger) => {
        return {
          background: `linear-gradient(
          to right,
          #5286ff 50%,
          #edecec 50%
        )`,
        };
      };
    },
  },
  created() { },
  watch: {
    uploadPercentage(newVal) {
      this.uploadProgress = newVal;
    },
    searchOffer(val) {
      this.$store.commit("teklifToplamaStore/setSearch", val);
    },
    activeTab(newVal) {
      if (newVal == 0) {
        this.$nextTick(() => {
          this.$vs.loading({
            container: "#teklif",
            scale: 0.6,
          });
          this.$store
            .dispatch("teklifToplamaStore/fetchTeklif")
            .then((res) => {
              this.$vs.loading.close("#teklif > .con-vs-loading");
            })
            .catch(() => { });
        });
      } else if (newVal == 4) {
      }
    },
    printTypeUnits(newVal) {
      while (this.multiply.length < Number(newVal)) {
        this.multiply.push({ TRNUM: "", EN: "", BOY: "" });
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
    "selectedLabel.printType"(value) {
      if (value !== "Çoklu") {
        this.multiply = [];
        this.printTypeUnits = 0;
      }
    },
    // "hammadde.type"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: value,
    //       sorgu: "1",
    //     });
    //   }
    // },
    // "hammadde.gk1"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: this.hammadde.type,
    //       sorgu: "2",
    //       gk1: this.hammadde.gk1,
    //     });
    //   }
    // },
    // "hammadde.gk2"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: this.hammadde.type,
    //       sorgu: "3",
    //       gk1: this.hammadde.gk1,
    //       gk2: this.hammadde.gk2,
    //     });
    //   }
    // },
    // "hammadde.gk3"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: this.hammadde.type,
    //       sorgu: "4",
    //       gk1: this.hammadde.gk1,
    //       gk2: this.hammadde.gk2,
    //       gk3: this.hammadde.gk3,
    //     });
    //   }
    // },
    // "hammadde.gk4"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: this.hammadde.type,
    //       sorgu: "5",
    //       gk1: this.hammadde.gk1,
    //       gk2: this.hammadde.gk2,
    //       gk3: this.hammadde.gk3,
    //       gk4: this.hammadde.gk4,
    //     });
    //   }
    // },
    // "hammadde.gk5"(value) {
    //   if (value !== null) {
    //     this.$store.dispatch("teklifToplamaStore/fetchGk1", {
    //       evrakNo: this.hammadde.type,
    //       sorgu: "6",
    //       gk1: this.hammadde.gk1,
    //       gk2: this.hammadde.gk2,
    //       gk3: this.hammadde.gk3,
    //       gk4: this.hammadde.gk4,
    //       gk5: this.hammadde.gk5,
    //     });
    //   }
    // },
    // "hammadde.gk6"(value) {
    //   if (value !== null) {
    //     // this.$store.dispatch("teklifToplamaStore/fetchGk1", { evrakNo: this.hammadde.type, sorgu: "1" })
    //   }
    // },
    "hammadde": {
      handler(value) {
        this.$vs.loading({
          container: '#hammadde-loading',
          scale: 1
        })
        const sorguMap = {
          type: "1",
          gk1: "2",
          gk2: "3",
          gk3: "4",
          gk4: "5",
          gk5: "6",
        };

        for (const key in sorguMap) {
          if (value[key] !== null) {
            const payload = {
              evrakNo: this.hammadde.type,
              sorgu: sorguMap[key],
            };
            if (key !== "type") {
              for (let i = 1; i <= parseInt(sorguMap[key]); i++) {
                payload[`gk${i}`] = this.hammadde[`gk${i}`];
              }
            }

            this.$store.dispatch("teklifToplamaStore/fetchGk1", payload).then((res) => {
              this.$vs.loading.close('#hammadde-loading > .con-vs-loading')
            }).catch((e) => { });
          }
        }
      },
      deep: true,
    },
    getGk1List(value) {
      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk1 = "";
      }
    },
    getGk2List(value) {
      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk2 = "";
      }
    },
    getGk3List(value) {
      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk3 = "";
      }
    },
    getGk4List(value) {

      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk4 = "";
      }
    },
    getGk5List(value) {

      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk5 = "";
      }
    },
    getGk6List(value) {
      if (value.length == 1 && value[0].KOD == "") {
        this.hammadde.gk6 = "";
      }
    },
  },
};
</script>
<style scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 34px;
  height: 20px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 34px;
}

.slider:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

input:checked+.slider {
  background-color: #2196f3;
}

input:checked+.slider:before {
  transform: translateX(14px);
}









.adet input {
  width: 150px !important;
}

.upload-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
}

.file-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px dashed #ccc;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;
}

.file-label:hover {
  background-color: #f9f9f9;
}

.file-label i {
  font-size: 3rem;
  color: #666;
}

.file-label span {
  font-size: 1rem;
  color: #333;
}

.progress-bar {
  position: relative;
  width: 100%;
  height: 20px;
  background-color: #f3f3f3;
  border-radius: 10px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background-color: #4caf50;
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 0.8rem;
  font-weight: bold;
  color: white;
}

.upload-button {
  padding: 0.5rem 1rem;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.upload-button:hover {
  background-color: #45a049;
}

#hammaddeList tr td:first-child {
  text-align: right;
  font-weight: 700;
}

#hammaddeList tr td {
  vertical-align: top;
  padding-right: 8px;
  padding-left: 8px;
  font-weight: 400;
}

#hammaddeList tr td {
  padding-bottom: 4px;
}

.hammadde {
  background-color: #e0ffe0;
  padding: 15px;
  border-radius: 5px;
}

#teklifToplamaMaliyetlendirme .vs-tabs--li:not(:first-child) button.vs-tabs--btn {
  pointer-events: none;
  user-select: none;
  cursor: not-allowed;
}

.vs-select--icon-clear {
  display: none;
}

.design-square span {
  color: #ffffff;
  font-weight: bold;
  width: 100%;
  background: -webkit-gradient(linear,
      left top,
      right top,
      from(rgba(0, 0, 0, 1)),
      color-stop(50%, rgba(255, 255, 255, 1)),
      to(rgba(0, 0, 0, 1)));
  background: linear-gradient(0deg, rgb(24 54 85) 0%, rgb(31 78 115) 100%);
  text-align: center;
}

.design-square {
  display: flex;
  box-shadow: inset 0px 0px 9px 5px #015773, 0px 0px 0px #015773;
  border-radius: 20px;
  width: calc(20% - 16px);
  min-height: 200px;
  background: #000000e3;
  background-image: linear-gradient(0deg, rgb(14 39 71) 0%, rgb(32 134 158) 100%);
  justify-content: center;
  align-items: center;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.1s ease-in-out;
  font-size: 15px;
}

.design-square:hover {
  background-image: linear-gradient(0deg, rgb(3 8 54) 0%, rgb(32 46 129) 100%);
  -webkit-box-shadow: inset 0px 0px 0px 0px #015773, 0px 0px 8px 5px #015773;
  box-shadow: inset 0px 0px 0px 0px #070a0a, 0px 0px 8px 5px #043591;
}

.design-square:hover span {
  background: linear-gradient(180deg, rgb(35 45 127) 0%, rgb(10 15 67) 100%);
}

.design-square.hover-effect span {
  background: linear-gradient(180deg, rgb(35 45 127) 0%, rgb(10 15 67) 100%);
}

.design-square.hover-effect {
  background-image: linear-gradient(0deg, rgb(3 8 54) 0%, rgb(32 46 129) 100%);
  -webkit-box-shadow: inset 0px 0px 0px 0px #015773, 0px 0px 8px 5px #015773;
  box-shadow: inset 0px 0px 0px 0px #070a0a, 0px 0px 8px 5px #043591;
}

.teklifItem {
  box-shadow: 1px 2px 30px 0 rgba(0, 0, 0, 0.11),
    0 5px 15px 0 rgba(0, 0, 0, 0.08) !important;
  cursor: pointer;
}

.teklifItem:hover {
  scale: 1.02;
  background-color: #eff9f5 !important;
}

.addDiv {
  /* box-shadow: inset 0 0 14px #789f77; */
  display: flex;
  min-height: 100px;
  background-color: #cecfcc59;
  border-radius: 10px;
  align-content: center;
  justify-content: center;
  align-items: center;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
}

.kodAd {
  background-color: #d5d5d57a;
}

.kodAd td {
  padding: 8px;
}

#colorList tr:first-child td {
  background-color: #e2e2e2;
  font-weight: 600;
}

#colorList td {
  padding: 5px;
}

.renks label {
  font-size: 15px;
  cursor: pointer;
  user-select: none;
}

.renks input {
  cursor: pointer;
  width: 15px;
  height: 15px
}
</style>
