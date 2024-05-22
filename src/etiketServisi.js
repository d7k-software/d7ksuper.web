const aktifEvrakNo = "";
const evrakSorgu = "";
const satirSorgu = "";
const evrakEtiket = "";
const satirEtiket = "";
const kontrol = "";
const kriter1 = "";
export default {
  //Evrak için gerekli bilgilieri sisteme yüklüyoruz
  evrakSec(evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket, kontrol, kriter1) {

    this.aktifEvrakNo = evrakNo;
    this.evrakSorgu = evrakSorgu;
    this.satirSorgu = satirSorgu;
    this.evrakEtiket = evrakEtiket;
    this.satirEtiket = satirEtiket;
    this.kontrol = kontrol;
    this.kriter1 = kriter1;

  },
  bilgiGetir() {
    var dataModel = {
      evrakNo: this.aktifEvrakNo,
      evrakSorgu: this.evrakSorgu,
      satirSorgu: this.satirSorgu,
      evrakEtiket: this.evrakEtiket,
      satirEtiket: this.satirEtiket,
      kontrol: this.kontrol,
      kriter1: this.kriter1,
    }
    return dataModel;
  },
  //Seçili menü ile seçili evrağın doğruluğunu kontrol ediyoruz
  evrakKontrol(komponent) {
    if (this.aktifEvrakNo == "") {
      return false;
    } else if (this.aktifKomponent == "") {
      return false;
    } else if (this.aktifKomponent != komponent) {
      return false;
    } else if (
      this.aktifKomponent == komponent &&
      this.evrakNo != null &&
      this.evrakNo != ""
    ) {
      return true;
    }
  },


};
