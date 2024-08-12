<template>
  <div>
    <vs-button
      color="warning"
      type="gradient"
      class="w-full mb-3"
      @click="resetAllData"
      >Temizle</vs-button
    >
    <vx-card
      :card-background="cardBackground"
      :content-color="contentColor"
      title="Toplu Stok Kartı Oluştur"
      title-color="primary"
      class="mb-5"
    >
      <div class="vx-col w-full mb-5">
        <label>Materyal Tipi</label>
        <vs-select
          autocomplete
          v-model="materialName"
          class="w-full select-large mt-5"
          color="primary"
          :disabled="materialName"
          @change="(selectedValue) => selectedGroup(selectedValue)"
        >
          <vs-select-item
            :key="stokKart.TRNUM"
            :value="stokKart"
            :text="stokKart.KOD + ' - ' + stokKart.AD"
            v-for="stokKart in materialList"
            class="w-full"
          />
        </vs-select>
      </div>
    </vx-card>
    <transition name="slide-fade">
      <transition-group name="slide-fade" v-if="childMaterialList.length > 0">
        <vx-card
          :content-color="contentColor"
          :card-background="cardBackground"
          title-color="primary"
          class="mb-5"
          v-for="(childMaterial, index) in childMaterialList"
          :key="'childTest' + index"
        >
          <div class="vx-col w-full mb-5">
            <vs-select
              autocomplete
              v-model="selectedMaterials[index]"
              :class="['w-full', 'select-large', 'mt-5']"
              color="primary"
              @change="
                (selectedValue) => handleSelectChange(selectedValue, index)
              "
              :disabled="selectedMaterials[index]"
            >
              <vs-select-item
                :key="index"
                :value="material"
                :text="material.KOD + ' - ' + material.AD"
                v-for="(material, index) in childMaterial"
                class="w-full"
              />
            </vs-select>
          </div>
        </vx-card>
      </transition-group>
    </transition>
    <transition name="slide-fade">
      <vx-card
        title-color="primary"
        class="mb-5"
        title="Birim Ve Kart Tipi Seç"
        v-if="unitType.length > 0"
      >
        <div class="cardAndUnit">
          <div>
            <vs-select
              autocomplete
              label="Birim Tipi"
              v-model="selectedUnitType"
              color="primary"
            >
              <vs-select-item
                :key="index"
                :value="unit.KOD"
                :text="unit.AD"
                v-for="(unit, index) in unitType"
              />
            </vs-select>
          </div>
          <div>
            <vs-select
              autocomplete
              label="Kart Tipi"
              v-model="selectedCardType"
              color="primary"
            >
              <vs-select-item
                :key="index"
                :value="card.KOD"
                :text="card.AD"
                v-for="(card, index) in cardType"
              />
            </vs-select>
          </div>
        </div>
      </vx-card>
    </transition>
    <transition name="slide-fade">
      <vx-card
        title-color="primary"
        class="mb-5"
        title="Müşteri Seç"
        v-if="checkAuth && isStop && selectedCardType && selectedUnitType"
      >
        <div class="cardAndUnit">
          <div class="w-full">
            <vs-select
              autocomplete
              v-model="selectedCustomer"
              color="primary w-50"
              class="w-full"
            >
              <vs-select-item
                :key="index"
                :value="unit"
                :text="unit.KOD + ' - ' + unit.AD"
                v-for="(unit, index) in customerList"
              />
            </vs-select>
          </div>
        </div>
      </vx-card>
    </transition>
    <transition name="slide-fade">
      <div>
        <vs-input-number
          v-model="howMany"
          :min="1"
          v-if="
            isStop &&
            selectedCardType &&
            selectedUnitType &&
            ((checkAuth && selectedCustomer) || checkAuth == false)
          "
          label="Üretilecek Stok Kodu adedi:"
          style="justify-content: flex-start; margin: 2vw 0px"
        />
      </div>
    </transition>
    <transition name="slide-fade">
      <vs-button
        color="primary"
        type="filled"
        class="mb-5"
        @click="sendData"
        v-if="
          isStop &&
          selectedCardType &&
          selectedUnitType &&
          ((checkAuth && selectedCustomer) || checkAuth == false)
        "
        >Stok Kodu Oluştur</vs-button
      >
    </transition>
    <vx-card
      title="Stok Kodu İsimlendir"
      title-color="primary"
      class="mb-5"
      v-if="localeCodeList.length > 0"
    >
      <vs-table :data="localeCodeList">
        <template slot="thead">
          <vs-th>Stok Kodu</vs-th>
          <vs-th>Stok Adı</vs-th>
          <vs-th>Stok Açıklaması</vs-th>
          <vs-th>İngilizce Adı</vs-th>
          <vs-th>Sil</vs-th>
        </template>

        <template slot-scope="{ data }">
          <vs-tr :key="indextr" v-for="(tr, indextr) in data">
            <vs-td :data="tr.kod">{{ tr.kod }}</vs-td>
            <vs-td :data="tr.ad">
              <input
                type="text"
                placeholder="Ad Giriniz"
                v-model="tr.ad"
                class="tableInput"
                :ref="'ad' + indextr"
                @keyup.enter="pressEnter('ad' + indextr)"
              />
            </vs-td>
            <vs-td :data="tr.aciklama" class="aciklama">
              <input
                type="text"
                placeholder="Açıklama Giriniz"
                v-model="tr.aciklama"
                class="tableInput"
                :ref="'aciklama' + indextr"
                @keyup.enter="pressEnter('aciklama' + indextr)"
              />

              <!-- <template slot="edit">
                <vs-input
                 class="w-full"
                  v-model="tr.aciklama"
                />
              </template>-->
            </vs-td>
            <vs-td :data="tr.aciklama" class="aciklama">
              <input
                type="text"
                placeholder="İngilizce Ad"
                v-model="tr.reftext01"
                class="tableInput"
                :ref="'ingilizce' + indextr"
                @keyup.enter="pressEnter('ingilizce' + indextr)"
              />
            </vs-td>
            <vs-td>
              <vs-button
                radius
                color="danger"
                type="gradient"
                icon-pack="feather"
                icon="icon-trash-2"
                @click="deleteCode(tr.kod)"
              ></vs-button>
            </vs-td>
          </vs-tr>
        </template>
      </vs-table>
    </vx-card>
    <transition name="slide-fade">
      <vs-button
        :disabled="buttonIsDisabled"
        color="primary"
        type="filled"
        class="mb-5"
        @click="saveData"
        v-if="localeCodeList.length > 0"
        >KAYDET</vs-button
      >
    </transition>
  </div>
</template>

<style >
.tableInput {
  padding: 6px;
  width: 100%;
  border: none;
}
.tableInput:focus {
  border: 1px solid rgba(12, 218, 12, 0.485);
  border-radius: 7px;
}
.aciklama .empty {
  display: none !important;
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 1s ease;
}

.slide-fade-enter,
.slide-fade-leave-to {
  transform: translateY(-30px);
  opacity: 0;
}
.cardAndUnit {
  display: flex;
  flex-direction: row;
  column-gap: 3vw;
  flex-wrap: wrap;
}

.dropdown-button-container {
  display: flex;
  align-items: center;
}
.btn-drop {
  border-radius: 0px 5px 5px 0px;
  border-left: 1px solid rgba(255, 255, 255, 0.2);
}
.btnx {
  border-radius: 5px 0px 0px 5px;
}
</style>
<script>
import _ from "lodash";
import notify from "devextreme/ui/notify";
import vSelect from "vue-select";
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      buttonIsDisabled: false,
      localeCodeList: [],
      selectedCustomer: "",
      checkAuth: false,
      switch1: false,
      howMany: 1,
      selectedCardType: "",
      selectedUnitType: "",
      contentColor: "",
      cardBackground: "",
      isStop: false,
      disabledSelects: [],
      selectedMaterials: [],
      materialName: null,
      isDisabled: false,
    };
  },
  methods: {
    pressEnter(refName) {
      console.log(this.$refs[refName][0]);
      this.$refs[refName][0].blur();
    },
    deleteCode(codes) {
      this.localeCodeList = this.localeCodeList.filter((code) => {
        return code.kod !== codes;
      });
    },
    async checkAuthor() {
      await this.$http
        .get(
          "v1/User/GetComponentSettings?Id=" +
            JSON.parse(localStorage.getItem("UserData")).companies[0].customerId
        )
        .then((response) => {
          this.checkAuth = response.data.data.some(
            (item) => item.key == "MusteriSecimiYapilsin"
          );
        });
    },
    async saveData() {
      this.buttonIsDisabled = true;
      this.$vs.loading();
      this.selectedCustomer = {
        kod: this.selectedCustomer.KOD,
        ad: this.selectedCustomer.AD,
        kodAlanNo: this.selectedCustomer.GRUPKODU_TABLO_ALAN,
        kodEvrakNo: this.selectedCustomer.GRUPKODU_EVRAKNO,
      };
      await this.$store.dispatch("topluStokKartTanimlari/pushSaveData", {
        selectedCardType: this.selectedCardType,
        selectedUnitType: this.selectedUnitType,
        howMany: this.howMany,
        codeList: this.localeCodeList,
        selectedCustomer: this.selectedCustomer,
        checkAuth: this.checkAuth,
      });
      this.$vs.loading.close();
      this.buttonIsDisabled = false;
    },
    async sendData() {
      this.$vs.loading();
      const value = {
        birlesim: this.stokKodu,
        adet: this.howMany,
      };
      await this.$store.dispatch("topluStokKartTanimlari/pushAllCode", value);
    },
    async selectedGroup(selectedValue) {
      if (selectedValue !== null) {
        this.$store.dispatch("topluStokKartTanimlari/getSubKod", {
          materialTypes: selectedValue.TRNUM,
          subEvrak: false,
        });
        this.$store.dispatch("topluStokKartTanimlari/pushStockCode", {
          kod: selectedValue.KOD,
          ad: selectedValue.AD,
          kodEvrakNo: selectedValue.GRUPKODU_EVRAKNO,
          kodAlanNo: selectedValue.GRUPKODU_TABLO_ALAN,
        });
        this.$store.dispatch(
          "topluStokKartTanimlari/pushName",
          selectedValue.AD
        );
      }
    },
    async handleSelectChange(selectedValue) {
      this.$store.dispatch("topluStokKartTanimlari/getSubKod", {
        materialTypes: selectedValue,
        subEvrak: true,
      });
      this.$store.dispatch("topluStokKartTanimlari/pushStockCode", {
        kod: selectedValue.KOD,
        ad: selectedValue.AD,
        kodEvrakNo: selectedValue.GRUPKODU_EVRAKNO,
        kodAlanNo: selectedValue.GRUPKODU_TABLO_ALAN,
      });
      this.$store.dispatch("topluStokKartTanimlari/pushName", selectedValue.AD);
    },
    async resetAllData() {
      this.selectedMaterials = [];
      this.isDisabled = false;
      this.materialName = null;
      this.selectedCardType = "";
      this.selectedUnitType = "";
      this.contentColor = "";
      this.cardBackground = "";
      this.howMany = 1;
      this.selectedCustomer = "";
      await this.$store.dispatch("topluStokKartTanimlari/resetAllData");
      await this.$store.dispatch("topluStokKartTanimlari/getGrupkod");
      await this.checkAuthor();
    },
  },
  async created() {
    this.resetAllData();
  },
  computed: {
    ...mapGetters({
      materialList: "topluStokKartTanimlari/_getMaterialList",
      childMaterialList: "topluStokKartTanimlari/_getChildMaterial",
      isEnded: "topluStokKartTanimlari/_isEnded",
      unitType: "topluStokKartTanimlari/_getUnitType",
      cardType: "topluStokKartTanimlari/_getCardType",
      stokKodu: "topluStokKartTanimlari/_getStockCode",
      error: "topluStokKartTanimlari/_getError",
      success: "topluStokKartTanimlari/_getSuccess",
      codeList: "topluStokKartTanimlari/_getCodeList",
      isSaved: "topluStokKartTanimlari/_getIsSaved",
      customerList: "topluStokKartTanimlari/_getCustomerList",
    }),
  },
  components: {
    FormWizard,
    TabContent,
  },
  watch: {
    materialName(value) {
      if (this.checkAuth === true && value !== null && value.KOD == 5) {
        this.checkAuth = true;
      } else {
        this.checkAuth = false;
      }
      if (this.checkAuth) {
        this.$store.dispatch("topluStokKartTanimlari/getCustomerList");
      }
    },
    codeList(value) {
      this.localeCodeList = _.cloneDeep(value);
    },
    isSaved(value) {
      if (value === true) {
        this.resetAllData();
        this.$store.dispatch("topluStokKartTanimlari/changeIsSaved");
      }
    },
    success(success) {
      if (success !== null) {
        this.$vs.loading.close();
        notify("İşlem Başarılı..", "success", 2000);
      }
    },
    error(error) {
      if (error !== null) {
        this.$vs.dialog({
          color: error.color,
          title: error.title,
          text: error.text,
          acceptText: error.acceptText,
          accept: error.accept,
          position: error.position,
        });
        this.$vs.loading.close();
      }
    },
    selectedMaterials(value) {
      if (
        value.length === this.childMaterialList.length &&
        this.isEnded === true
      ) {
        this.cardBackground = "success";
        this.contentColor = "black";
        this.isStop = true;
        this.$store.dispatch("topluStokKartTanimlari/getUnit");
        this.$store.dispatch("topluStokKartTanimlari/getCard");
      }
    },
  },
  components: {
    "v-select": vSelect,
  },
};
</script>
