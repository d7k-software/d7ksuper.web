/*=========================================================================================
  File Name: store.js
  Description: Vuex store
  ----------------------------------------------------------------------------------------
  Item Name: Vuexy - Vuejs, HTML & Laravel Admin Dashboard Template
  Author: Pixinvent
  Author URL: http://www.themeforest.net/user/pixinvent
==========================================================================================*/

import Vue from "vue";
import Vuex from "vuex";
import state from "./state";
import getters from "./getters";
import mutations from "./mutations";
import actions from "./actions";
import topluStokKartTanimlari from "./TopluStokKartTanimlari/topluStokKartTanimlari";
import signalRStore from "./signalR/signalRStore";
import musteriYonetimiStore from "./MusteriYonetimi/musteriYonetimiStore";
import temsilciDegerlendirmeStore from "./TemsilciDegerlendirme/temsilciDegerlendirmeStore";
import horizontalNavStore from "./HorizontalNav/horizontalNavStore";
import kullaniciTakipStore from "./D7KKullaniciTaklipSistemi/kullaniciTakipStore";
import sikayetVeOneriStore from "./B2bSikayetVeOneri/sikayetVeOneriStore";
import scadaBildirimStore from "./ScadaBildirim/scadaBildirimStore";
import b2bMenuStore from "./B2bMenuStore/b2bMenuStore";
import checkPlatformStore from "./CheckPlatform/checkPlatformStore";

Vue.use(Vuex);

export default new Vuex.Store({
  getters,
  mutations,
  state,
  actions,
  modules: {
    topluStokKartTanimlari,
    signalRStore,
    musteriYonetimiStore,
    temsilciDegerlendirmeStore,
    horizontalNavStore,
    kullaniciTakipStore,
    sikayetVeOneriStore,
    scadaBildirimStore,
    b2bMenuStore,
    checkPlatformStore,
  },
  strict: process.env.NODE_ENV !== "production",
});
