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
    etiket = etiket.replaceAll("@QrValue", qrbase64);
    etiket = etiket.replaceAll("@Ref01", data.Ref01);
    etiket = etiket.replaceAll("@Ref02", data.Ref02);
    etiket = etiket.replaceAll("@Ref03", data.Ref03);
    etiket = etiket.replaceAll("@Ref04", data.Ref04);
    etiket = etiket.replaceAll("@Ref05", data.Ref05);
    etiket = etiket.replaceAll("@Ref06", data.Ref06);
    etiket = etiket.replaceAll("@Ref07", data.Ref07);
    etiket = etiket.replaceAll("@Ref08", data.Ref08);
    etiket = etiket.replaceAll("@Ref09", data.Ref09);
    etiket = etiket.replaceAll("@Ref10", data.Ref10);
    etiket = etiket.replaceAll("@Ref11", data.Ref11);
    etiket = etiket.replaceAll("@Ref12", data.Ref12);
    etiket = etiket.replaceAll("@Ref13", data.Ref13);
    etiket = etiket.replaceAll("@Ref14", data.Ref14);
    etiket = etiket.replaceAll("@Ref15", data.Ref15);
    etiket = etiket.replaceAll("@Ref16", data.Ref16);
    etiket = etiket.replaceAll("@Ref17", data.Ref17);
    etiket = etiket.replaceAll("@Ref18", data.Ref18);
    etiket = etiket.replaceAll("@Ref19", data.Ref19);
    etiket = etiket.replaceAll("@Ref20", data.Ref20);
    etiket = etiket.replaceAll("@Date01", this.formatDate(this.Date01));
    etiket = etiket.replaceAll("@Date02", this.formatDate(this.Date02));
    etiket = etiket.replaceAll("@Date03", this.formatDate(this.Date03));
    etiket = etiket.replaceAll("@Date04", this.formatDate(this.Date04));
    etiket = etiket.replaceAll("@Date05", this.formatDate(this.Date05));

    etiket = etiket.replaceAll("@SipNo", data.SIPARISNO);
    etiket = etiket.replaceAll("@Tarih", this.formatDate(this.bugun));

    etiket = etiket.replaceAll("@MüsteriAdi", data.MUSTERIKODU_AD);
    etiket = etiket.replaceAll("AmbalajNo", data.SERINO);

    etiket = etiket.replaceAll("@PaketAdet", data.PAKET_MIKTARI);
    etiket = etiket.replaceAll("@AdetMetre", data.PAKET_ICI_MIKTARI);
    etiket = etiket.replaceAll("@AdetMetre", data.PAKET_ICI_MIKTARI);

    etiket = etiket.replaceAll("@StokKodu", data.KOD2);
    etiket = etiket.replaceAll("@StokAdi", data.AD);

    etiket = etiket.replaceAll("@Miktar", data.SF_MIKTAR);
    etiket = etiket.replaceAll("@ToplamMiktar", data.SF_MIKTAR);

    etiket = etiket.replaceAll("@Sf_Unit", data.SF_SF_UNIT);

    etiket = etiket.replaceAll("@QrBarcodeBase64", qrbase64);


    return etiket;
  },


  // üretim emirleri etiketi
  etiketbarkodDoldur(etiket, data, stokadqr, partibarcode, uretimbarcode, sktbarcode) {

    etiket = etiket.replaceAll("@SKTTarihBarcode", sktbarcode);
    etiket = etiket.replaceAll("@UretimTarihBarcode", uretimbarcode);
    etiket = etiket.replaceAll("@PartiNoBarcode", partibarcode);
    etiket = etiket.replaceAll("@StokAdiQr", stokadqr);
    etiket = etiket.replaceAll("@StokAdi", data.AD);
    etiket = etiket.replaceAll("@SKTTarih", data.SKT_TARIH);
    etiket = etiket.replaceAll("@UretimTarih", data.URT_TARIH);
    etiket = etiket.replaceAll("@PartiNo", data.LOTNUMBER);
    etiket = etiket.replaceAll("@EanKodu", data.EANKODU);


    return etiket;
  },
};
