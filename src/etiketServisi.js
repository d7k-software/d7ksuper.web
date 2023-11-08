const aktifEvrakNo = "";
const evrakSorgu = "";
const satirSorgu = "";
const evrakEtiket = "";
const satirEtiket = "";

export default {
  //Evrak için gerekli bilgilieri sisteme yüklüyoruz
  evrakSec(evrakNo, evrakSorgu, satirSorgu, evrakEtiket, satirEtiket) {
    this.aktifEvrakNo = evrakNo;
    this.evrakSorgu = evrakSorgu;
    this.satirSorgu = satirSorgu;
    this.evrakEtiket = evrakEtiket;
    this.satirEtiket = satirEtiket;

  },
  bilgiGetir() {
    var dataModel = {
      evrakNo: this.aktifEvrakNo,
      evrakSorgu: this.evrakSorgu,
      satirSorgu: this.satirSorgu,
      evrakEtiket: this.evrakEtiket,
      satirEtiket: this.satirEtiket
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
  async yazdir(evrakSorgu, satirSorgu, etiket) {
    console.log(etiket);

    var evrakBilgileri = await this.dataGetir(evrakSorgu + "Evrak");

    var satirBilgileri = await this.dataGetir(satirSorgu + "Satir");


    var disp_setting =
      "toolbar=no,location=no,directories=no,menubar=no, scrollbars=no,width=1000, height=1000";
    var myWindow = window.open("", "", disp_setting);
    myWindow.document.open();
    myWindow.document.write(html);
    myWindow.document.close();
    myWindow.focus();
    setTimeout(function () {
      myWindow.print();
      myWindow.close();
    }, 500);
  },
  async dataGetir(sorguAnahtari) {
    this.kriterler1 = {
      metin1: this.aktifEvrakNo,
      queryKey: sorguAnahtari,
    };
    var response = await this.aktifVueHttp.post(
      "v1/Dynamic/GetQueryReplaceData",
      this.kriterler1
    );
    var sorguSonucu = JSON.parse(response.data.data.dataJson);
    return sorguSonucu;
  },
};
