const aktifEvrakNo = "";
const aktifKomponent = "";
const aktifVueHttp = null;

const formEvrakNo = "";
export default {
  //Evrak için gerekli bilgilieri sisteme yüklüyoruz
  evrakSec(evrakNo, komponent, vueHttp) {
    this.aktifEvrakNo = evrakNo;
    this.aktifKomponent = komponent;
    this.aktifVueHttp = vueHttp;
    this.formEvrakNo = evrakNo;
  },
  evrakGetir() { 
    return this.formEvrakNo;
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
  async yazdir(html, rowHtml, key) {
    var evrakBilgisi = await this.dataGetir(key + "HtmlSorgu");

    var satirBilgileri = await this.dataGetir(key + "HtmlSorguSatir");

    for (const [key, value] of Object.entries(evrakBilgisi[0])) {
      html = html.replace(new RegExp("@" + key, "g"), value);
    }
    // Buraya ALTKISIM diye Sayfa atlama kontrolü yapıcam include ile 

    satirBilgileri.forEach((satir) => {
      var yeniSatirHtml = rowHtml;
      for (const [key, value] of Object.entries(satir)) {
        yeniSatirHtml = yeniSatirHtml.replace(
          new RegExp("@" + key, "g"),
          value
        );
      }

      html = html.replace("@YeniSatir", yeniSatirHtml + " \n @YeniSatir");
    });

    html = html.replace("@YeniSatir", "");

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
