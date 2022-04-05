import moment from "moment";

export default {
  formatDate(newDate) {
    return moment(newDate).format("YYYY/MM/DD");
  },
  async etiketGetir(etiketAdi) {
    var response = await this.$http.get("v1/User/GetLabel?key=" + etiketAdi);
    if (response.status == 200) {
      var etiketMetni = response.data.data.labelData;
      return etiketMetni;
    } else {
      return "HATA";
    }
  },
  etiketDoldur(etiket, data, qrbase64) {
    etiket = etiket.replace("@QrValue", qrbase64);
    etiket = etiket.replace("@Ref01", data.Ref01);
    etiket = etiket.replace("@Ref02", data.Ref02);
    etiket = etiket.replace("@Ref03", data.Ref03);
    etiket = etiket.replace("@Ref04", data.Ref04);
    etiket = etiket.replace("@Ref05", data.Ref05);
    etiket = etiket.replace("@Ref06", data.Ref06);
    etiket = etiket.replace("@Ref07", data.Ref07);
    etiket = etiket.replace("@Ref08", data.Ref08);
    etiket = etiket.replace("@Ref09", data.Ref09);
    etiket = etiket.replace("@Ref10", data.Ref10);
    etiket = etiket.replace("@Ref11", data.Ref11);
    etiket = etiket.replace("@Ref12", data.Ref12);
    etiket = etiket.replace("@Ref13", data.Ref13);
    etiket = etiket.replace("@Ref14", data.Ref14);
    etiket = etiket.replace("@Ref15", data.Ref15);
    etiket = etiket.replace("@Ref16", data.Ref16);
    etiket = etiket.replace("@Ref17", data.Ref17);
    etiket = etiket.replace("@Ref18", data.Ref18);
    etiket = etiket.replace("@Ref19", data.Ref19);
    etiket = etiket.replace("@Ref20", data.Ref20);
    etiket = etiket.replace("@Date01", this.formatDate(this.Date01));
    etiket = etiket.replace("@Date02", this.formatDate(this.Date02));
    etiket = etiket.replace("@Date03", this.formatDate(this.Date03));
    etiket = etiket.replace("@Date04", this.formatDate(this.Date04));
    etiket = etiket.replace("@Date05", this.formatDate(this.Date05));

    etiket = etiket.replace("@SipNo", data.SIPARISNO);
    etiket = etiket.replace("@Tarih", this.formatDate(this.bugun));

    etiket = etiket.replace("@MüsteriAdi", data.MUSTERIKODU_AD);
    etiket = etiket.replace("AmbalajNo", data.SERINO);

    etiket = etiket.replace("@PaketAdet", data.PAKET_MIKTARI);
    etiket = etiket.replace("@AdetMetre", data.PAKET_ICI_MIKTARI);
    etiket = etiket.replace("@AdetMetre", data.PAKET_ICI_MIKTARI);

    etiket = etiket.replace("@StokKodu", data.KOD2);
    etiket = etiket.replace("@StokAdi", data.AD);

    etiket = etiket.replace("@Miktar", data.SF_MIKTAR);
    etiket = etiket.replace("@ToplamMiktar", data.SF_MIKTAR);

    etiket = etiket.replace("@Sf_Unit", data.SF_SF_UNIT);

    etiket = etiket.replace("@QrBarcodeBase64", qrbase64);

    return etiket;
  },
};
