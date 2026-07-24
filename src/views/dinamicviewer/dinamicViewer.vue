<template>
  <div>
    <!-- Dynamic component rendering - supports multiple components at once -->
    <component
      v-for="(componentConfig, index) in activeComponents"
      :key="`${componentConfig.name}-${index}`"
      :is="componentConfig.name"
      v-bind="componentConfig.props"
    />
  </div>
</template>

<script>
import LogoCariKartTanimlari from "../cusomview/LogoCariKartTanimlari.vue";

export default {
  components: {
    // local adminden d7k ya taşınan sayfalar..
    "kullanici-tanimlari": () =>
      import(
        /*webpackChunkName:"KullaniciTanimlari"*/ "../localadmin/kullanicilar.vue"
      ),
    "yetki-tanimlari": () =>
      import(/*webpackChunkName:"YetkiTanimlari"*/ "../localadmin/roller.vue"),

    "cari-hesap-extresi": () =>
      import(
        /*webpackChunkName:"CariHesapExtresi"*/ "../cusomview/CariHesapExtresi.vue"
      ),

    // D7K Sayfaları
    "web-satistan-iade-onay": () =>
      import(
        /*webpackChunkName:"WebSatistanIadeOnay"*/ "../cusomview/WebSatistanIadeOnay.vue"
      ),
    "kullanici-sirket-tanimlari": () =>
      import(
        /*webpackChunkName:"KullaniciSirketTanimlari"*/ "../cusomview/KullaniciSirketTanimlari.vue"
      ),
    "sayim-giris-web": () =>
      import(
        /*webpackChunkName:"SayimGirisWeb"*/ "../cusomview/SayimGirisWeb.vue"
      ),
    "kalite-raporlari": () =>
      import(
        /*webpackChunkName:"KaliteRaporlari"*/ "../cusomview/KaliteRaporlari.vue"
      ),
    "cari-siparis-raporu": () =>
      import(
        /*webpackChunkName:"CariSiparisRaporu"*/ "../cusomview/CariSiparisRaporu.vue"
      ),
    "web-satis-siparisleri": () =>
      import(
        /*webpackChunkName:"WebSatisSiparisleri"*/ "../cusomview/WebSatisSiparisleri.vue"
      ),
    "web-satis-siparis-onay": () =>
      import(
        /*webpackChunkName:"WebSatisSiparisOnay"*/ "../cusomview/WebSatisSiparisOnay.vue"
      ),

    "is-emri-olusturma": () =>
      import(
        /*webpackChunkName:"IsEmriOlusturma"*/ "../cusomview/IsEmriOlusturma.vue"
      ),
    "kapasite-raporu": () =>
      import(
        /*webpackChunkName:"KapasiteRaporu"*/ "../cusomview/KapasiteRaporu.vue"
      ),

    "paketleme-etiket-sistemi": () =>
      import(
        /*webpackChunkName:"PaketlemeEtiketSistemi"*/ "../cusomview/PaketlemeEtiketSistemi.vue"
      ),
    "siparis-bul": () =>
      import(/*webpackChunkName:"SiparisBul"*/ "../cusomview/SiparisBul.vue"),

    "proje-tanimlari": () =>
      import(
        /*webpackChunkName:"ProjeTanimlari"*/ "../cusomview/ProjeTanimlari.vue"
      ),
    "satislarin-dibb-tuketimi": () =>
      import(
        /*webpackChunkName:"SatislarinDIBBTuketimi"*/ "../cusomview/SatislarinDIBBTuketimi.vue"
      ),

    "satistan-iade": () =>
      import(
        /*webpackChunkName:"ProjeTanimlari"*/ "../cusomview/SatistanIade.vue"
      ),

    "tezgah-planlama": () =>
      import(
        /*webpackChunkName:"TezgahPlanlama"*/ "../cusomview/TezgahPlanlama.vue"
      ),
    "stok-devir-hizi": () =>
      import(
        /*webpackChunkName:"StokDevirHizi"*/ "../cusomview/StokDevirHizi.vue"
      ),
    "uts-1": () => import(/*webpackChunkName:"Uts1"*/ "../cusomview/Uts1.vue"),
    "uts-2": () => import(/*webpackChunkName:"Uts2"*/ "../cusomview/Uts2.vue"),
    "uts-3": () => import(/*webpackChunkName:"Uts3"*/ "../cusomview/Uts3.vue"),
    "uts-4": () => import(/*webpackChunkName:"Uts4"*/ "../cusomview/Uts4.vue"),

    "adresleme-web": () =>
      import(
        /*webpackChunkName:"AdreslemeWeb"*/ "../cusomview/AdreslemeWeb.vue"
      ),

    "vakum-is-emri": () =>
      import(
        /*webpackChunkName:"VakumIsEmriOlusturma"*/ "../cusomview/VakumIsEmriOlusturma.vue"
      ),
    "cari-hesap-fisi": () =>
      import(
        /*webpackChunkName:"CariHesapFisi"*/ "../cusomview/CariHesapFisi.vue"
      ),
    "bolme-etiketleme-uts": () =>
      import(
        /*webpackChunkName:"BolmeEtiketlemeUts"*/ "../cusomview/BolmeEtiketlemeUts.vue"
      ),

    "montaj-urt-sis": () =>
      import(
        /*webpackChunkName:"MontajUretimSistemi"*/ "../cusomview/MontajUretimSistemi.vue"
      ),

    "satinalma-teklif-listesi": () =>
      import(
        /*webpackChunkName:"SatinalmaTeklifListesi"*/ "../cusomview/SatinalmaTeklifListesi.vue"
      ),
    "satinalma-teklif": () =>
      import(
        /*webpackChunkName:"SatinalmaTeklif"*/ "../cusomview/SatinalmaTeklif.vue"
      ),
    "piyasa-arastirma-onay": () =>
      import(
        /*webpackChunkName:"PiyasaArastirmaOnayFormu"*/ "../cusomview/PiyasaArastirmaOnayFormu.vue"
      ),
    "stok-raporu-pivot": () =>
      import(
        /*webpackChunkName:"StokRaporuPivot"*/ "../cusomview/StokRaporuPivot.vue"
      ),
    "stok-raporu-pivot-karsilastirma": () =>
      import(
        /*webpackChunkName:"StokRaporuPivotKarsilastirma"*/ "../cusomview/StokRaporuPivotKarsilastirma.vue"
      ),
    "uretim-sarf-evrak-karsilastirma": () =>
      import(
        /*webpackChunkName:"UretimSarfEvrakKarsilastirma"*/ "../cusomview/UretimSarfEvrakKarsilastirma.vue"
      ),
    "scada-aktarim": () =>
      import(
        /*webpackChunkName:"ScadaAktarim"*/ "../cusomview/ScadaAktarim.vue"
      ),
    "olusturulmus-sevk-emri-2": () =>
      import(
        /*webpackChunkName:"OlusturulmusSevkEmirleri2"*/ "../cusomview/OlusturulmusSevkEmirleri2.vue"
      ),

    "fazla-tuketim-kontrol": () =>
      import(
        /*webpackChunkName:"FazlaTuketimKontrol"*/ "../cusomview/FazlaTuketimKontrol.vue"
      ),

    "palet-miktar-duzenle": () =>
      import(
        /*webpackChunkName:"PaletMiktarDuzenle"*/ "../cusomview/PaletMiktarDuzenle.vue"
      ),

    "sevk-emri-2": () =>
      import(/*webpackChunkName:"SevkEmri2"*/ "../cusomview/SevkEmri2.vue"),

    "aylara-gore-yillik-tanimlar": () =>
      import(
        /*webpackChunkName:"OnayTakipEkrani"*/ "../cusomview/AylaraGoreYillikTanimlar.vue"
      ),
    "vardiya-kapasiteleri": () =>
      import(
        /*webpackChunkName:"OnayTakipEkrani"*/ "../cusomview/VardiyaKapasiteleri.vue"
      ),
    "onay-takip-ekrani": () =>
      import(
        /*webpackChunkName:"OnayTakipEkrani"*/ "../cusomview/OnayTakipEkrani.vue"
      ),

    "satis-irsaliye-kalite-giris": () =>
      import(
        /*webpackChunkName:"SatisIrsaliyeKaliteGirisi"*/ "../cusomview/SatisIrsaliyeKaliteGirisi.vue"
      ),

    "satinalma-kalite-giris": () =>
      import(
        /*webpackChunkName:"SatinalmaKaliteGirisi"*/ "../cusomview/SatinalmaKaliteGirisi.vue"
      ),

    "uretim-kalite-giris": () =>
      import(
        /*webpackChunkName:"UretimEmriKaliteGirisi"*/ "../cusomview/UretimEmriKaliteGirisi.vue"
      ),

    "satinalma-fatura-onay": () =>
      import(
        /*webpackChunkName:"SatinalmaFaturaOnay"*/ "../cusomview/SatinalmaFaturaOnay.vue"
      ),
    "scada-rapor": () =>
      import(
        /*webpackChunkName:"D7KKullaniciTakipSistemi"*/ "../cusomview/ScadaRapor.vue"
      ),
    "kullanici-takip-sistemi": () =>
      import(
        /*webpackChunkName:"D7KKullaniciTakipSistemi"*/ "../cusomview/D7KKullaniciTakipSistemi.vue"
      ),

    "scada-bildirim": () =>
      import(
        /*webpackChunkName:"ScadaBildirim"*/ "../cusomview/ScadaBildirim.vue"
      ),
    "ic-satinalma-talebi-listesi": () =>
      import(
        /*webpackChunkName:"IcSatinalmaSiparisiListesi"*/ "../cusomview/IcSatinalmaSiparisiListesi.vue"
      ),
    "malzeme-ihtiyac-planlama": () =>
      import(
        /*webpackChunkName:"MalzemeIhtiyacPlanlama"*/ "../cusomview/MalzemeIhtiyacPlanlama.vue"
      ),
    "siparis-maliyet-analizi": () =>
      import(
        /*webpackChunkName:"SiparisMaliyetAnalizi"*/ "../cusomview/SiparisMaliyetAnalizi.vue"
      ),

    "siparis-ihtiyac-planlama": () =>
      import(
        /*webpackChunkName:"SiparisIhtiyacPlanlama"*/ "../cusomview/SiparisIhtiyacPlanlama.vue"
      ),
    "plastik-maliyet-hesaplama": () =>
      import(
        /*webpackChunkName:"PlastikMaliyetHesaplama"*/ "../cusomview/PlastikMaliyetHesaplama.vue"
      ),

    "gida-satis-siparisi": () =>
      import(
        /*webpackChunkName:"GidaSatisSiparisi"*/ "../cusomview/GidaSatisSiparisi.vue"
      ),

    "ithalat-maliyet-hesaplama": () =>
      import(
        /*webpackChunkName:"IthalatMaliyetHesaplama"*/ "../cusomview/IthalatMaliyetHesaplama.vue"
      ),
    "mps-uretim-bildirimi": () =>
      import(
        /*webpackChunkName:"MpsUretimBildirimi"*/ "../cusomview/MpsUretimBildirimi.vue"
      ),
    "mps-uretim-bildirimi2": () =>
      import(
        /*webpackChunkName:"MpsUretimBildirimi2"*/ "../cusomview/MpsUretimBildirimi2.vue"
      ),

    "toplu-stok-kart-tanimlari": () =>
      import(
        /*webpackChunkName:"StokKartTanimlari"*/ "../cusomview/addTopluStokKartiTanimlari.vue"
      ),

    "istirakler-stok-devir-raporu2": () =>
      import(
        /*webpackChunkName:"IstiraklerStokDevirRaporu2"*/ "../cusomview/IstiraklerStokDevirRaporu2.vue"
      ),
    "grup-kodu-tanimlari-klasik": () =>
      import(
        /*webpackChunkName:"GrupKoduTanimlariKlasik"*/ "../cusomview/GrupKoduTanimlariKlasik.vue"
      ),

    "kalite-kontrol-plani-tanimlari": () =>
      import(
        /*webpackChunkName:"KaliteKontrolPlaniTanimlari"*/ "../cusomview/KaliteKontrolPlaniTanimlari.vue"
      ),

    "malzeme-talebi-olustur2": () =>
      import(
        /*webpackChunkName:"MalzemeTalebiOlustur2"*/ "../cusomview/MalzemeTalebiOlustur2.vue"
      ),

    "stok-kart-tanimlari": () =>
      import(
        /*webpackChunkName:"StokKartTanimlari"*/ "../cusomview/addStokKartTanimlari.vue"
      ),

    "uretime-masraf-paylari-dagitimi": () =>
      import(
        /*webpackChunkName:"UretimeMasrafPaylariDagitimi"*/ "../cusomview/UretimeMasrafPaylariDagitimi.vue"
      ),
    "ihtiyac-planlama": () =>
      import(
        /*webpackChunkName:"IhtiyacPlanlama"*/ "../cusomview/IhtiyacPlanlama.vue"
      ),
    "cari-bazli-ihtiyac-planlama": () =>
      import(
        /*webpackChunkName:"CariBazliIhtiyacPlanlama"*/ "../cusomview/CariBazliIhtiyacPlanlama.vue"
      ),

    "istirakler-ingiltere-stok-satislar": () =>
      import(
        /*webpackChunkName:"IstiraklerIngiltereStokveSatislari"*/ "../cusomview/IstiraklerIngiltereStokveSatislari.vue"
      ),
    "istirakler-polonya-stok-satislari": () =>
      import(
        /*webpackChunkName:"IstiraklerPolonyaStokveSatislari"*/ "../cusomview/IstiraklerPolonyaStokveSatislari.vue"
      ),
    "istirakler-stok-devir-raporu-parametreleri": () =>
      import(
        /*webpackChunkName:"IstiraklerStokDevirRaporuParametreleri"*/ "../cusomview/IstiraklerStokDevirRaporuParametreleri.vue"
      ),
    "istirakler-stok-devir-raporu": () =>
      import(
        /*webpackChunkName:"IstiraklerStokDevirRaporu"*/ "../cusomview/IstiraklerStokDevirRaporu.vue"
      ),
    "operator-tanimlari": () =>
      import(
        /*webpackChunkName:"OperatorTanimlari"*/ "../cusomview/OperatorTanimlari.vue"
      ),

    "depo-tanimlari": () =>
      import(
        /*webpackChunkName:"DepoTanimlari"*/ "../cusomview/DepoTanimlari.vue"
      ),

    "proje-takip": () =>
      import(/*webpackChunkName:"ProjeTakip"*/ "../cusomview/ProjeTakip.vue"),

    "stok-20": () =>
      import(/*webpackChunkName:"Stok20"*/ "../cusomview/Stok20.vue"),

    "is-listesi": () =>
      import(/*webpackChunkName:"IsListesi"*/ "../cusomview/IsListesi.vue"),

    "b2b-delist-urun-listesi": () =>
      import(
        /*webpackChunkName:"B2BDelistUrunListesi"*/ "../cusomview/B2BDelistUrunListesi.vue"
      ),
    "malzeme-talepleri-alaska": () =>
      import(
        /*webpackChunkName:"MalzemeTalepleriAlaska"*/ "../cusomview/MalzemeTalepleriAlaska.vue"
      ),
    "siparis-uretim-bildirimi": () =>
      import(
        /*webpackChunkName:"SiparisUretimBildirimi"*/ "../cusomview/SiparisUretimBildirimi.vue"
      ),

    "depodan-depoya-transfer-web": () =>
      import(
        /*webpackChunkName:"DepodanDepoyaTransferWeb"*/ "../cusomview/DepodanDepoyaTransferWeb.vue"
      ),
    "bolme-etiketleme-web": () =>
      import(
        /*webpackChunkName:"BolmeEtiketlemeWeb"*/ "../cusomview/BolmeEtiketlemeWeb.vue"
      ),
    "gerceklesen-sevk-raporu": () =>
      import(
        /*webpackChunkName:"GerceklesenSevkRaporu"*/ "../cusomview/GerceklesenSevkRaporu.vue"
      ),
    "operasyon-fire-bildirim": () =>
      import(
        /*webpackChunkName:"OperasyonFireBildirim"*/ "../cusomview/OperasyonFireBildirim.vue"
      ),
    "okut-tuket": () =>
      import(/*webpackChunkName:"OkutTuket"*/ "../cusomview/OkutTuket.vue"),

    "okut-tuket-2": () =>
      import(/*webpackChunkName:"OkutTuket2"*/ "../cusomview/OkutTuket2.vue"),

    "okut-tuket-indirilen-stoklar": () =>
      import(
        /*webpackChunkName:"OkutTuketIndirilenStoklar"*/ "../cusomview/OkutTuketIndirilenStoklar.vue"
      ),
    "vukuat-tutanak-kayit": () =>
      import(
        /*webpackChunkName:"VukuatTutanakKayit"*/ "../cusomview/VukuatTutanakKayit.vue"
      ),
    "siparis-sure-takip-raporu": () =>
      import(
        /*webpackChunkName:"SiparisSureTakipRaporu"*/ "../cusomview/SiparisSureTakipRaporu.vue"
      ),
    "fiyat-onay": () =>
      import(/*webpackChunkName:"FiyatOnayla"*/ "../cusomview/FiyatOnayla.vue"),
    "siparis-sure-takip": () =>
      import(
        /*webpackChunkName:"SiparisSureTakip"*/ "../cusomview/SiparisSureTakip.vue"
      ),
    "operasyon-tanimlari": () =>
      import(
        /*webpackChunkName:"OperasyonTanimlari"*/ "../cusomview/OperasyonTanimlari.vue"
      ),
    "tezgah-tanimlari": () =>
      import(
        /*webpackChunkName:"TezgahTanimlari"*/ "../cusomview/TezgahTanimlari.vue"
      ),
    "uretim-fisi-kesme": () =>
      import(
        /*webpackChunkName:"UretimFisiKesme"*/ "../cusomview/UretimFisiKesme.vue"
      ),
    "sayim-envanter-listesi": () =>
      import(
        /*webpackChunkName:"SayimEnvanterListesi"*/ "../cusomview/SayimEnvanterListesi.vue"
      ),
    "ic-satin-alma-talebi": () =>
      import(
        /*webpackChunkName:"IcSatinAlmaTalebi"*/ "../cusomview/IcSatinAlmaTalebi.vue"
      ),
    "ic-satinalma-talebi-logo": () =>
      import(
        /*webpackChunkName:"LogoIcSatinalmaTalebi"*/ "../cusomview/IcSatinalmaTalebiLogo.vue"
      ),
    "hammadde-maliyet-tanimi": () =>
      import(
        /*webpackChunkName:"HammaddeMaliyetTanimi"*/ "../cusomview/HammaddeMaliyetTanimi.vue"
      ),
    "periyodik-sayim-mukayese": () =>
      import(
        /*webpackChunkName:"PeriyodikSayimMukayese"*/ "../cusomview/PeriyodikSayimMukayese.vue"
      ),

    "logo-standart-maliyet": () =>
      import(
        /*webpackChunkName:"LogoStandartMaliyet"*/ "../cusomview/LogoStandartMaliyet.vue"
      ),

    "uretim-revizyon-teklifi": () =>
      import(
        /*webpackChunkName:"UretimRevizyonTeklifi"*/ "../cusomview/UretimRevizyonTeklifi.vue"
      ),

    "uretim-revizyon-listesi": () =>
      import(
        /*webpackChunkName:"UretimRevizyonListesi"*/ "../cusomview/UretimRevizyonListesi.vue"
      ),

    "uss-raporu-bayi": () =>
      import(
        /*webpackChunkName:"USSRaporuBayivePlesiyerBazli"*/ "../cusomview/USSRaporuBayivePlesiyerBazli.vue"
      ),
    "satis-siparisi": () =>
      import(
        /*webpackChunkName:"SatisSiparisi"*/ "../cusomview/SatisSiparisi.vue"
      ),
    "satis-siparisi-listesi": () =>
      import(
        /*webpackChunkName:"SatisSiparisListesi"*/ "../cusomview/SatisSiparisListesi.vue"
      ),

    "fiyat-listesi": () =>
      import(
        /*webpackChunkName:"FiyatListesi"*/ "../cusomview/FiyatListesi.vue"
      ),
    "mps-is-emri": () =>
      import(/*webpackChunkName:"MPSIsEmri"*/ "../cusomview/MPSIsEmri.vue"),
    "mps-is-emri-listesi": () =>
      import(
        /*webpackChunkName:"MPSIsEmriListesi"*/ "../cusomview/MPSIsEmriListesi.vue"
      ),
    "fiyat-listesi-satirlari": () =>
      import(
        /*webpackChunkName:"FiyatListesiSatirlari"*/ "../cusomview/FiyatListesiSatirlari.vue"
      ),
    "urun-agaci": () =>
      import(/*webpackChunkName:"UrunAgaci"*/ "../cusomview/UrunAgaci.vue"),
    "urun-agaci-listesi": () =>
      import(
        /*webpackChunkName:"UrunAgaciListesi"*/ "../cusomview/UrunAgaciListesi.vue"
      ),
    "ziyaretci-giris-cikis-takibi": () =>
      import(
        /*webpackChunkName:"ZiyaretciGirisCikisTakibi"*/ "../cusomview/ZiyaretciGirisCikisTakibi.vue"
      ),
    "izin-surecleri": () =>
      import(
        /*webpackChunkName:"izinSurecleri"*/ "../cusomview/izinSurecleri.vue"
      ),
    "satin-alma-siparisi": () =>
      import(
        /*webpackChunkName:"SatinalmaSiparisi"*/ "../cusomview/SatinalmaSiparisi.vue"
      ),
    "satin-alma-siparisi-listesi": () =>
      import(
        /*webpackChunkName:"SatinalmaSiparisListesi"*/ "../cusomview/SatinalmaSiparisListesi.vue"
      ),
    "skt-gecen-urunler": () =>
      import(
        /*webpackChunkName:"SKTGecenUrunler"*/ "../cusomview/SKTGecenUrunler.vue"
      ),

    "skt-gecen-urunler": () =>
      import(
        /*webpackChunkName:"SKTGecenUrunler"*/ "../cusomview/SKTGecenUrunler.vue"
      ),
    "depodan-depoya-transfer": () =>
      import(
        /*webpackChunkName:"DepodanDepoyaTransferRaporu"*/ "../cusomview/DepodanDepoyaTransferRaporu.vue"
      ),
    "grafik-uretim-bivas": () =>
      import(
        /*webpackChunkName:"GrafikUretım"*/ "../cusomview/GrafikUretim.vue"
      ),

    "bicak-talepleri": () =>
      import(
        /*webpackChunkName:"BicakTalepleri"*/ "../cusomview/BicakTalepleri.vue"
      ),
    "bekleyen-grafikler": () =>
      import(
        /*webpackChunkName:"BekleyenGrafikler"*/ "../cusomview/BekleyenGrafikler.vue"
      ),
    "renk-ebat-talepleri": () =>
      import(
        /*webpackChunkName:"RenkveEbatTalepleri"*/ "../cusomview/RenkveEbatTalepleri.vue"
      ),
    "dinamic-master-table": () =>
      import(/*webpackChunkName:"dinamicMasterTable"*/ "./dinamicMasterTable"),
    "dssraporu-parametreleri": () =>
      import(
        /*webpackChunkName:"DSSRaporuParametreleri"*/
        "../cusomview/DSSRaporuParametreleri.vue"
      ),
    "lokasyon-goruntule": () =>
      import(
        /*webpackChunkName:"LokasyonGoruntuleme"*/
        "../cusomview/LokasyonGoruntuleme.vue"
      ),
    "ucantay-stok-hareket-raporu": () =>
      import(
        /*webpackChunkName:"UcantayStokHareketRaporu"*/
        "../cusomview/UcantayStokHareketRaporu.vue"
      ),
    "lokasyon-goruntule-ekstra": () =>
      import(
        /*webpackChunkName:"LokasyonGoruntulemeEkstra"*/
        "../cusomview/LokasyonGoruntulemeEkstra.vue"
      ),
    "ithalat-stoklari": () =>
      import(
        /*webpackChunkName:"OyuncakStokTablosuUcantay"*/
        "../cusomview/OyuncakStokTablosuUcantay.vue"
      ),

    "turn-over": () =>
      import(
        /*webpackChunkName:"TurnOverHedefRaporu"*/
        "../cusomview/TurnOverHedefRaporu.vue"
      ),
    "turn-over-parameter": () =>
      import(
        /*webpackChunkName:"TurnOverHedefRaporuParametreleri"*/
        "../cusomview/TurnOverHedefRaporuParametreleri.vue"
      ),
    "dinamic-table": () =>
      import(/*webpackChunkName:"dinamicTable"*/ "./dinamicTable"),

    "crm-added": () =>
      import(/*webpackChunkName:"crmAdded"*/ "../cusomview/crmAdded"),

    "ucantay-SisnetAracStoklari": () =>
      import(
        /*webpackChunkName:"SisnetAracStoklari"*/
        "../cusomview/SisnetAracStoklari"
      ),
    "uretim-SiparisIsListesi": () =>
      import(
        /*webpackChunkName:"UretimSiparisIsListesi"*/
        "../cusomview/UretimSiparisIsListesi.vue"
      ),
    "uretim-SiparisFormu": () =>
      import(
        /*webpackChunkName:"UretimSiparisFormu"*/
        "../cusomview/UretimSiparisFormu.vue"
      ),
    uygunsuzluklarim: () =>
      import(
        /*webpackChunkName:"uygunsuzluklarim"*/
        "../cusomview/Uygunsuzluklarim"
      ),
    "nakit-Akis": () =>
      import(
        /*webpackChunkName:"NakitAkisPage"*/
        "../cusomview/NakitAkisPage.vue"
      ),

    "sayim-mukayese-raporu": () =>
      import(
        /*webpackChunkName:"SayimMukayeseRaporu"*/ "../cusomview/SayimMukayeseRaporu.vue"
      ),
    "kredi-takip": () =>
      import(/*webpackChunkName:"KrediTakip"*/ "../cusomview/KrediTakip.vue"),
    "gelir-gider-takip": () =>
      import(
        /*webpackChunkName:"GelirGiderTakip"*/
        "../cusomview/GelirGiderTakip.vue"
      ),
    "email-sablon-tanimla": () =>
      import(
        /*webpackChunkName:"EmailSablon"*/
        "../cusomview/emailSablonTanimla.vue"
      ),

    "toplu-mail-gonderimi": () =>
      import(
        /*webpackChunkName:"topluMailGonderimi"*/
        "../cusomview/topluMailGonderimi.vue"
      ),
    "toplu-mail-oturumlari": () =>
      import(
        /*webpackChunkName:"topluMailOturumlari"*/
        "../cusomview/topluMailOturumlari.vue"
      ),

    "operasyon-bildirim-uretim-emirleri": () =>
      import(
        /*webpackChunkName:"operasyonBildirimUretimEmirleri"*/
        "../cusomview/operasyonBildirimUretimEmirleri.vue"
      ),
    "aktarim-kontrol": () =>
      import(
        /*webpackChunkName:"AktarimKontrol"*/
        "../cusomview/AktarimKontrol.vue"
      ),

    "operasyon-bildirim-etiket-cikar": () =>
      import(
        /*webpackChunkName:"OperasyonBildirimEtiketCikar"*/
        "../cusomview/OperasyonBildirimEtiketCikar.vue"
      ),
    "uretim-programi": () =>
      import(
        /*webpackChunkName:"UretimPlanlari"*/
        "../cusomview/UretimProgrami.vue"
      ),
    "calisma-bildirimi": () =>
      import(
        /*webpackChunkName:"CalismaBildirimi10"*/
        "../cusomview/CalismaBildirimi10.vue"
      ),
    "sevk-emirleri": () =>
      import(
        /*webpackChunkName:"SevkEmirleri"*/
        "../cusomview/SevkEmirleri.vue"
      ),
    "olusturulmus-sevk-emirleri": () =>
      import(
        /*webpackChunkName:"OlusturulmusSevkEmirleri"*/
        "../cusomview/OlusturulmusSevkEmirleri.vue"
      ),
    "logo-stokkontrol01": () =>
      import(
        /*webpackChunkName:"LogoStokKontrol01"*/
        "../cusomview/LogoStokKontrol01.vue"
      ),
    "malzeme-talep-olustur": () =>
      import(
        /*webpackChunkName:"MalzemeTalebiOlustur"*/
        "../cusomview/MalzemeTalebiOlustur.vue"
      ),
    "lokasyon-onerileri": () =>
      import(
        /*webpackChunkName:"LokasyonOnerileri"*/
        "../cusomview/LokasyonOnerileri.vue"
      ),
    "sevk-emirleri-raporu": () =>
      import(
        /*webpackChunkName:"SevkEmirleriRaporu"*/
        "../cusomview/SevkEmirleriRaporu.vue"
      ),
    "butce-hedef-tanimlari": () =>
      import(
        /*webpackChunkName:"ButceHedefTanimlari"*/
        "../cusomview/ButceHedefTanimlari.vue"
      ),

    "butce-hedef-tanimlari-hat-bazli": () =>
      import(
        /*webpackChunkName:"ButceHedefTanimlariHatBazli"*/
        "../cusomview/ButceHedefTanimlariHatBazli.vue"
      ),
    "butce-hedef-tanimlari-musteri-bazli": () =>
      import(
        /*webpackChunkName:"ButceHedefTanimlariMusteriBazli"*/
        "../cusomview/ButceHedefTanimlariMusteriBazli.vue"
      ),
    "senkron-fis-kontrolu": () =>
      import(
        /*webpackChunkName:"SenkronFisKontrolu"*/
        "../cusomview/SenkronFisKontrolu.vue"
      ),
    "operasyon-kayitlari": () =>
      import(
        /*webpackChunkName:"UretimKayitlari"*/
        "../cusomview/OperasyonKayitlari.vue"
      ),
    "kalite-onay-mal-kabul": () =>
      import(
        /*webpackChunkName:"KaliteOnayMalKabul"*/
        "../cusomview/KaliteOnayMalKabul.vue"
      ),
    "calisma-bildirim-etiket": () =>
      import(
        /*webpackChunkName:"CalismaBildirimEtiket"*/
        "../cusomview/CalismaBildirimEtiket.vue"
      ),
    "uretim-fisi-kayitlari": () =>
      import(
        /*webpackChunkName:"UretimFisiKayitlari"*/
        "../cusomview/UretimFisiKayitlari.vue"
      ),
    "sarf-miktar-raporu": () =>
      import(
        /*webpackChunkName:"SarfMiktarRaporu"*/
        "../cusomview/SarfMiktarRaporu.vue"
      ),
    "fire-miktar-raporu": () =>
      import(
        /*webpackChunkName:"FireMiktarRaporu"*/
        "../cusomview/FireMiktarRaporu.vue"
      ),
    "sayim-detay-listesi": () =>
      import(
        /*webpackChunkName:"SayimDetayListe"*/
        "../cusomview/SayimDetayListe.vue"
      ),
    "sayim-ozet-listesi": () =>
      import(
        /*webpackChunkName:"SayimOzetListesi"*/
        "../cusomview/SayimOzetListesi.vue"
      ),
    "sayim-genel-listesi": () =>
      import(
        /*webpackChunkName:"SayimGenelListesi"*/
        "../cusomview/SayimGenelListesi.vue"
      ),
    "boyutlu-lokasyon": () =>
      import(
        /*webpackChunkName:"3BoyutluLokasyon"*/
        "../cusomview/3BoyutluLokasyon.vue"
      ),
    "mal-kabul-duzeltme": () =>
      import(
        /*webpackChunkName:"MalKabulDuzeltme"*/
        "../cusomview/MalKabulDuzeltme.vue"
      ),
    "satin-alma-siparis-logo": () =>
      import(
        /*webpackChunkName:"LogoSatinAlmaSiparisi"*/
        "../cusomview/LogoSatinAlmaSiparisi.vue"
      ),

    "satin-alma-talep-onay": () =>
      import(
        /*webpackChunkName:"SatinAlmaTalepOnay"*/
        "../cusomview/SatinAlmaTalepOnay.vue"
      ),
    "calisma-sayfasi": () =>
      import(
        /*webpackChunkName:"CalismaSayfasi"*/
        "../cusomview/CalismaSayfasi.vue"
      ),
    "masraf-formu": () =>
      import(
        /*webpackChunkName:"MasrafFormu"*/
        "../cusomview/MasrafFormu.vue"
      ),
    "satis-siparisleri": () =>
      import(
        /*webpackChunkName:"SatisSiparisleri"*/
        "../cusomview/SatisSiparisleri.vue"
      ),
    "logo-satis-siparisleri": () =>
      import(
        /*webpackChunkName:"LogoSatisSiparisleri"*/
        "../cusomview/LogoSatisSiparisleri.vue"
      ),

    "satis-teklifleri": () =>
      import(
        /*webpackChunkName:"SatisTeklifleri"*/
        "../cusomview/SatisTeklifleri.vue"
      ),
    "operasyon-sure-takip": () =>
      import(
        /*webpackChunkName:"OperasyonSureTakip"*/
        "../cusomview/OperasyonSureTakip.vue"
      ),
    "uretim-fisi-takip": () =>
      import(
        /*webpackChunkName:"UretimFisiTakip"*/
        "../cusomview/UretimFisiTakip.vue"
      ),
    "avans-formu-logo": () =>
      import(
        /*webpackChunkName:"AvansFormuLogo"*/
        "../cusomview/AvansFormuLogo.vue"
      ),
    "musteri-temsilcisi-yonetimi": () =>
      import(
        /*webpackChunkName:"MusteriTemsilcisiYonetimi"*/

        "../cusomview/MusteriTemsilcisiYonetimi.vue"
      ),
    "logo-stok-kart-tanimlari": () =>
      import(
        /*webpackChunkName:"LogoStokKartTanimlari"*/
        "../cusomview/LogoStokKartTanimlari.vue"
      ),
    "temsilci-degerlendirme-yonetimi": () =>
      import(
        /*webpackChunkName:"TemsilciDegerlendirmeYonetimi"*/
        "../cusomview/temsilciDegerlendirmeYonetimi.vue"
      ),
    "musteri-sikayet-ve-oneri-yonetimi": () =>
      import(
        /*webpackChunkName:"MusteriSikayetVeOneriYonetimi"*/
        "../cusomview/MusteriSikayetVeOneriYonetimi.vue"
      ),
    "ongoru-listele-olustur": () =>
      import(
        /*webpackChunkName:"MusteriSikayetVeOneriYonetimi"*/
        "../cusomview/OngoruListeleOlustur.vue"
      ),
    "kombine-satis-siparisi": () =>
      import(
        /*webpackChunkName:"MusteriSikayetVeOneriYonetimi"*/
        "../cusomview/KombineSatisSiparisi.vue"
      ),
    "musteri-analizi": () =>
      import(
        /*webpackChunkName:"MusteriAnalizi"*/ "../cusomview/MusteriAnalizi.vue"
      ),
    "d7k-is-listesi": () =>
      import(
        /*webpackChunkName:"D7kİsListesi"*/ "../cusomview/D7kisListesi.vue"
      ),
    "calisma-saati-raporu": () =>
      import(
        /*webpackChunkName:"CalismaSaatiRaporu"*/ "../cusomview/CalismaSaatiRaporu.vue"
      ),

    // b2b Sayfaları

    "b2b-kullanici-duzenle": () =>
      import(
        /*webpackChunkName:"B2BKullanicilar"*/ "../b2bpages/B2BKullanicilar.vue"
      ),

    "b2b-urunler": () =>
      import(/*webpackChunkName:"Urunler"*/ "../cusomview/Urunler.vue"),

    "b2b-siparislerim": () =>
      import(
        /*webpackChunkName:"Siparislerim"*/ "../cusomview/Siparislerim.vue"
      ),
    "b2b-cari-hesap": () =>
      import(/*webpackChunkName:"CariHesap"*/ "../cusomview/CariHesap.vue"),
    "b2b-teklif-topla": () =>
      import(
        /*webpackChunkName:"B2BKullanicilar"*/ "../cusomview/tekliftopla.vue"
      ),

    //Barkod temelli ekleme yapmıyoruz ki
    "barkod-temelli": () =>
      import(/*webpackChunkName:"BarkodTemelli"*/ "../cusomview/barkodTemelli"),

    "dinamic-stock": () =>
      import(/*webpackChunkName:"DinamicStock"*/ "./dinamicStock"),
    "dinamic-pivot": () =>
      import(/*webpackChunkName:"DinamicPivot"*/ "./dinamicPivot"),
    "grp-added": () =>
      import(/*webpackChunkName:"GraphicAdded"*/ "../cusomview/graphicAdded"),
    "todo-added": () =>
      import(/*webpackChunkName:"TodoAdd"*/ "../cusomview/todoAdd"),
    "special-work-added": () =>
      import(
        /*webpackChunkName:"SpecialCreate"*/ "../cusomview/specialWorkAdd"
      ),
    "special-worklist": () =>
      import(
        /*webpackChunkName:"SpecialGetWorkFull"*/ "../cusomview/specialWorkList"
      ),
    "stok-hareketleriRaporu": () =>
      import(
        /*webpackChunkName:"StokHareketleriRaporu"*/ "../cusomview/StokHareketleriRaporu"
      ),
    "counting-add": () =>
      import(/*webpackChunkName:"CountingAdd"*/ "../cusomview/countingAdd"),
    "dinamic-apex-chart": () =>
      import(/*webpackChunkName:"DinamicApexChart"*/ "./dinamicApexPieChart"),
    "dinamic-apex-column-chart": () =>
      import(
        /*webpackChunkName:"DinamicApexColumnChart"*/ "./dinamicApexColumnChart"
      ),
    "bench-identification": () =>
      import(
        /*webpackChunkName:"BenchIdentification"*/ "../cusomview/benchIdentification"
      ),
    "check-point": () =>
      import(/*webpackChunkName:"GetCheckPoints"*/ "../cusomview/checkPoint"),
    "production-control": () =>
      import(
        /*webpackChunkName:"GetQuestions"*/ "../cusomview/createQuestions"
      ),
    "unsuitability-list": () =>
      import(
        /*webpackChunkName:"UnsuitabilityList"*/ "../cusomview/unsuitability"
      ),
    "add-unsuitability": () =>
      import(
        /*webpackChunkName:"CreateUnsuitability"*/ "../cusomview/addUnsuitability"
      ),
    "add-iadeuygunsuzluk": () =>
      import(
        /*webpackChunkName:"CreateIadeUygunsuzluk"*/ "../cusomview/iadeUygunsuzlukEkle.vue"
      ),
    "iadeUygunsuzluklari-List": () =>
      import(
        /*webpackChunkName:"IadeUygunsuzluklariList"*/ "../cusomview/iadeUygunsuzlukList.vue"
      ),
    "tex-cariKartTanimlari": () =>
      import(
        /*webpackChunkName:"TexCariKartTanimlari"*/ "../cusomview/texCariKartTanimlari"
      ),
    "tex-stokKartTanimlariEkstrafor": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariEkstrafor"*/ "../cusomview/texStokKartTanimlari"
      ),
    "tex-stokKartTanimlariEkstraforUBOM": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariEkstraforUBOM"*/ "../cusomview/texUrunAgaciTanimlari"
      ),
    "tex-stokKartTanimlariEkstraforPBOM": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariEkstraforPBOM"*/ "../cusomview/texUrunAgaciTanimlari"
      ),
    "tex-stokKartTanimlariIplik": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariIplik"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariCozgu": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariCozgu"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariBoyaKimyasal": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariBoyaKimyasal"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariApretan": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariApretan"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariYardimciMalzeme": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariYardimciMalzeme"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariSacak": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariSacak"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartTanimlariKordon": () =>
      import(
        /*webpackChunkName:"TexStokKartTanimlariKordon"*/ "../cusomview/texStokKartlari"
      ),
    "tex-stokKartlariUrunAgaciCozgu": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciCozgu"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciApretan": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciApretan"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciEkstratorUretim": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciEkstratorUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciEkstratorPaketleme": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciEkstratorPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciSacakUretim": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciSacakUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciSacakPaketleme": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciSacakPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciKordonUretim": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciKordonUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-stokKartlariUrunAgaciKordonPaketleme": () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaciKordonPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"
      ),
    "tex-satisSiparisi": () =>
      import(
        /*webpackChunkName:"TexSatisSiparisi"*/ "../cusomview/texSatisSiparisi.vue"
      ),
    "tex-satisSiparisListesi": () =>
      import(
        /*webpackChunkName:"TexSatisSiparisListesi"*/ "../cusomview/texSatisSiparisListesi.vue"
      ),
    "satis-akibetRaporu01": () =>
      import(
        /*webpackChunkName:"SatisAkibetRaporu01"*/ "../cusomview/satisAkibetRaporu01.vue"
      ),
    "tex-satinAlmaSiparisi": () =>
      import(
        /*webpackChunkName:"TexSatinAlmaSiparisi"*/ "../cusomview/texSatinalmaSiparisi.vue"
      ),
    "tex-satinAlmaSiparisListesi": () =>
      import(
        /*webpackChunkName:"TexSatinAlmaSiparisListesi"*/ "../cusomview/texSatinalmaSiparisListesi.vue"
      ),

    "uretim-fisiGirisi": () =>
      import(
        /*webpackChunkName:"UretimFisiGirisi"*/ "../cusomview/UretimFisiGirisi"
      ),
    "texuretim-fisiGirisi": () =>
      import(
        /*webpackChunkName:"TexUretimFisiGirisi"*/ "../cusomview/texUretimFisiGirisi"
      ),
    "uretim-fisiSiparisSecimEkrani": () =>
      import(
        /*webpackChunkName:"UretimFisiSiparisSecimEkrani"*/ "../cusomview/UretimFisiSiparisSecimEkrani"
      ),
    "uretim-fisiListele": () =>
      import(
        /*webpackChunkName:"UretimFisiListele"*/ "../cusomview/UretimFisiListele"
      ),
    "sevk-irsaliyesi": () =>
      import(
        /*webpackChunkName:"SevkIrsaliyesi"*/ "../cusomview/SevkIrsaliyesi"
      ),
    "sevk-irsaliyesiSiparisSecimEkrani": () =>
      import(
        /*webpackChunkName:"SevkIrsaliyesiSiparisSecimEkrani"*/ "../cusomview/SevkIrsaliyesiSiparisSecimEkrani"
      ),
    "sevk-irsaliyesiListele": () =>
      import(
        /*webpackChunkName:"SevkIrsaliyesiListele"*/ "../cusomview/SevkIrsaliyesiListele"
      ),
    "satinalma-irsaliyesi": () =>
      import(
        /*webpackChunkName:"SatinalmaIrsaliyesi"*/ "../cusomview/SatinalmaIrsaliyesi"
      ),
    "satinalma-irsaliyesiSiparisSecimEkrani": () =>
      import(
        /*webpackChunkName:"SatinalmaIrsaliyesiSiparisSecimEkrani"*/ "../cusomview/SatinalmaIrsaliyesiSiparisSecimEkrani"
      ),
    "satinalma-irsaliyesiEvrakAktarim": () =>
      import(
        /*webpackChunkName:"SatinalmaIrsaliyesiEvrakAktarim"*/ "../cusomview/SatinalmaIrsaliyesiEvrakAktarim"
      ),
    "satinalma-irsaliyesiListele": () =>
      import(
        /*webpackChunkName:"SatinalmaIrsaliyesiListele"*/ "../cusomview/SatinalmaIrsaliyesiListele"
      ),
    "stok-acilisFisi": () =>
      import(
        /*webpackChunkName:"StokAcilisFisi"*/ "../cusomview/StokAcilisFisi"
      ),
    "stok-durumRaporu": () =>
      import(
        /*webpackChunkName:"StokDurumRaporu"*/ "../cusomview/StokDurumRaporu"
      ),
    "stok-girisFisi": () =>
      import(/*webpackChunkName:"StokGirisFisi"*/ "../cusomview/StokGirisFisi"),
    "stok-cikisFisi": () =>
      import(/*webpackChunkName:"StokCikisFisi"*/ "../cusomview/StokCikisFisi"),
    "malzeme-talep-fisleri": () =>
      import(
        /*webpackChunkName:"MalzemeTalepFisleri"*/ "../cusomview/malzemeTalepFisleri"
      ),
    "malzeme-talep-fisleri-detaylari": () =>
      import(
        /*webpackChunkName:"MalzemeTalepFisleriDetaylari"*/ "../cusomview/malzemeTalepFisleriDetaylari.vue"
      ),
    "satinalma-iadeIrsaliyesi": () =>
      import(
        /*webpackChunkName:"SatinalmaIadeIrsaliyesi"*/ "../cusomview/SatinalmaIadeIrsaliyesi"
      ),
    "satis-iadeIrsaliyesi": () =>
      import(
        /*webpackChunkName:"SatisIadeIrsaliyesi"*/ "../cusomview/SatisIadeIrsaliyesi"
      ),
    "sistem-OnGorulenGiderler": () =>
      import(
        /*webpackChunkName:"OnGorulenGiderler"*/ "../cusomview/OnGorulenGiderler"
      ),
    "onay-SatinalmaSiparisiOnay": () =>
      import(
        /*webpackChunkName:"SatinalmaSiparisiOnay"*/ "../cusomview/SatinalmaSiparisiOnay"
      ),
    "satis-FoSatisTeklif": () =>
      import(/*webpackChunkName:"FoSatisTeklif"*/ "../cusomview/FoSatisTeklif"),

    "satis-ProformaInvoice": () =>
      import(
        /*webpackChunkName:"ProformaInvoice"*/ "../cusomview/ProformaInvoice"
      ),
    "satis-ProformaInvoiceList": () =>
      import(
        /*webpackChunkName:"ProformaInvoiceList"*/ "../cusomview/ProformaInvoiceList"
      ),
    "satis-ProformaCreate": () =>
      import(
        /*webpackChunkName:"ProformaCreate"*/ "../cusomview/ProformaCreate"
      ),
    "satis-ProformaCreated": () =>
      import(
        /*webpackChunkName:"ProformaCreated"*/ "../cusomview/ProformaCreated"
      ),
    "sabit-GrupKoduTanimlari": () =>
      import(
        /*webpackChunkName:"GrupKoduTanimlari"*/ "../cusomview/GrupKoduTanimlari"
      ),
    "sabit-USSStokDevirRaporuParametreleri": () =>
      import(
        /*webpackChunkName:"USSStokDevirRaporuParametreleri"*/ "../cusomview/USSStokDevirRaporuParametreleri"
      ),
    "sabit-ProformaMailTanimlari": () =>
      import(
        /*webpackChunkName:"ProformaMailTanimlari"*/ "../cusomview/ProformaMailTanimlari"
      ),
    "sabit-OyuncakStokTablosuTanimlari": () =>
      import(
        /*webpackChunkName:"OyuncakStokTablosuTanimlari"*/ "../cusomview/oyuncakStokTablosuTanimlari"
      ),
    "ucantay-SisnetSistemStokDevirRaporu": () =>
      import(
        /*webpackChunkName:"UcantaySisnetSistemStokDevirRaporu"*/ "../cusomview/UcantaySisnetSistemStokDevirRaporu"
      ),
    "ucantay-SistemPazarlamaSatislari": () =>
      import(
        /*webpackChunkName:"SistemPazarlamaSatislari"*/ "../cusomview/SistemPazarlamaSatislari"
      ),
    "ucantay-SisnetBayiStoklari": () =>
      import(
        /*webpackChunkName:"SisnetBayiStoklari"*/ "../cusomview/SisnetBayiStoklari"
      ),
    "ucantay-SisnetSatislari": () =>
      import(
        /*webpackChunkName:"SisnetSatislari"*/ "../cusomview/SisnetSatislari"
      ),

    "rapor-sevkiyatRaporuTemel": () =>
      import(
        /*webpackChunkName:"SevkiyatRaporuTemel"*/ "../cusomview/raporSevkiyatRaporuTemel"
      ),
    "rapor-sevkiyatRaporuMusteri": () =>
      import(
        /*webpackChunkName:"SevkiyatRaporuMusteri"*/ "../cusomview/raporSevkiyatRaporuMusteri"
      ),
    "rapor-sevkiyatRaporuUrun": () =>
      import(
        /*webpackChunkName:"SevkiyatRaporuUrun"*/ "../cusomview/raporSevkiyatRaporuUrun"
      ),
    "rapor-sevkiyatRaporuTemsilci": () =>
      import(
        /*webpackChunkName:"SevkiyatRaporuTemsilci"*/ "../cusomview/raporSevkiyatRaporuTemsilci"
      ),
    magazaSatis: () =>
      import(/*webpackChunkName:"MagazaSatis"*/ "../cusomview/magazaSatis"),
    magazaSatis2: () =>
      import(/*webpackChunkName:"MagazaSatis2"*/ "../cusomview/magazaSatis2"),
    LogoCariKartTanimlari: () =>
      import(
        /*webpackChunkName:"LogoCariKartTanimlari"*/ "../cusomview/LogoCariKartTanimlari.vue"
      ),
    "magaza-GecmisSiparisler": () =>
      import(
        /*webpackChunkName:"MagazaGecmisSiparisler"*/ "../cusomview/magazaGecmisSiparisler"
      ),
    "section-view": () =>
      import(/*webpackChunkName:"Section17View"*/ "../cusomview/section17View"),
    TexStokKartlariUrunAgaclari: () =>
      import(
        /*webpackChunkName:"TexStokKartlariUrunAgaclari"*/ "../cusomview/texStokKartlariUrunAgaclari.vue"
      ),
    FazlaTuketimKontrol: () =>
      import(
        /*webpackChunkName:"FazlaTuketimKontrol"*/ "../cusomview/FazlaTuketimKontrol.vue"
      ),
    "alacak-yaslandirma-web": () =>
      import(
        /*webpackChunkName:"AlacakYaslandirmaWeb"*/ "../cusomview/AlacakYaslandirmaWeb.vue"
      ),
    "ana-uretim-cizelgesi": () =>
      import(
        /*webpackChunkName:"AnaUretimCizelgesi"*/ "../cusomview/AnaUretimCizelgesi.vue"
      ),
    "stok-20-list": () =>
      import(/*webpackChunkName:"Stok20List"*/ "../cusomview/Stok20List.vue"),
    "stok-kullanilabilirlik-raporu": () =>
      import(
        /*webpackChunkName:"StokKullanilabilirlikRaporu"*/ "../cusomview/StokKullanilabilirlikRaporu.vue"
      ),
    "satis-raporu": () =>
      import(/*webpackChunkName:"SatisRaporu"*/ "../cusomview/SatisRaporu.vue"),
    "yeni-uygunsuzluk": () =>
      import(
        /*webpackChunkName:"YeniUygunsuzluk"*/ "../cusomview/YeniUygunsuzluk.vue"
      ),
    "ext-is-emri-olustur": () =>
      import(
        /*webpackChunkName:"ExtIsEmriOlustur"*/ "../cusomview/ExtIsEmriOlustur.vue"
      ),
    "isemri-olustur-srl": () =>
      import(
        /*webpackChunkName:"IsemriOlusturSrl"*/ "../cusomview/IsemriOlusturSrl.vue"
      ),
    "stok-karti-hiyerarsisi": () =>
      import(
        /*webpackChunkName:"StokKartiHiyerarsisi"*/ "../cusomview/StokKartiHiyerarsisi.vue"
      ),
    "plaka-palet-yukleme": () =>
      import(
        /*webpackChunkName:"PlakaPaletYukleme"*/ "../cusomview/PlakaPaletYukleme.vue"
      ),
    "siparis-toplama2": () =>
      import(
        /*webpackChunkName:"SiparisToplama2Web"*/ "../cusomview/SiparisToplama2Web.vue"
      ),
    "siparis-toplama-sevk": () =>
      import(
        /*webpackChunkName:"SiparisToplamaSevk"*/ "../cusomview/SiparisToplamaSevk.vue"
      ),
  },
  props: {
    type: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
    url: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
    comp: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
    tasinacakveri: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
    BarkodTemelli: {
      type: [String, Number, Boolean, Object, Array],
      default: null,
    },
  },
  data() {
    return {
      page: null,
    };
  },
  computed: {
    /**
     * Returns array of active component configurations
     * Supports multiple components rendering at once
     * Each component config has: { name: 'component-name', props: {...} }
     */
    activeComponents() {
      const components = [];
      const { type, comp, page } = this;

      if (!comp) return components;

      // Helper function to add component with props (prevents duplicates)
      const addComponent = (name, props = {}) => {
        // Check if component already exists to prevent duplicates
        const exists = components.some((c) => c.name === name);
        if (!exists) {
          components.push({ name, props });
        }
      };

      // Page-based components (can be multiple at once)
      if (type == 0 && page != null) {
        if (page.includes("GetGraphics")) {
          addComponent("grp-added");
        }
        if (page.includes("GetTodo")) {
          addComponent("todo-added");
        }
        if (page.includes("GetCountings")) {
          addComponent("counting-add");
        }
      }

      // Type-based components
      if (type == 4 || type == 12) {
        addComponent("dinamic-table", {
          tasinacakveri: this.tasinacakveri,
          url: this.url,
          comp: this.comp,
        });
      }
      if (type == 6) {
        addComponent("dinamic-master-table", {
          tasinacakveri: this.tasinacakveri,
          url: this.url,
          comp: this.comp,
        });
      }
      if (type == 5 || type == 13) {
        addComponent("dinamic-pivot", {
          tasinacakveri: this.tasinacakveri,
          url: this.url,
          comp: this.comp,
        });
      }
      if (type == 7) {
        addComponent("dinamic-stock", {
          url: this.url,
          comp: this.comp,
          tasinacakveri: this.tasinacakveri,
        });
      }
      if (type == 10) {
        addComponent("dinamic-apex-chart", {
          tasinacakveri: this.tasinacakveri,
          url: this.url,
        });
      }
      if (type == 11) {
        addComponent("dinamic-apex-column-chart", {
          tasinacakveri: this.tasinacakveri,
          url: this.url,
        });
      }
      if (type == 17) {
        addComponent("section-view", { url: this.url, comp: this.comp });
      }

      // Comp.key based components (type == 0)
      if (type == 0 && comp.key) {
        const compKey = String(comp.key || "").trim();

        // Üretim Fişi Takip — explicit (menü key: UretimFisiTakip)
        if (
          compKey === "UretimFisiTakip" ||
          compKey === "uretim-fisi-takip" ||
          compKey === "UretimFisiTakibi"
        ) {
          addComponent("uretim-fisi-takip", {
            url: this.url,
            comp: this.comp,
          });
        }

        // Special work components
        if (comp.key == "SpecialCreate") {
          addComponent("special-work-added", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "SpecialGetWorkFull") {
          addComponent("special-worklist", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }

        // Bench, CheckPoint, Questions
        if (comp.key === "GetBenches") {
          addComponent("bench-identification");
        }
        if (comp.key === "GetCheckPoints") {
          addComponent("check-point");
        }
        if (comp.key === "GetQuestions") {
          addComponent("production-control");
        }

        // Unsuitability components
        if (comp.key == "UnsuitabilityList") {
          addComponent("unsuitability-list", {
            url: this.url,
            comp: this.comp,
          });
        }
        if (comp.key == "Uygunsuzluklarim") {
          addComponent("uygunsuzluklarim", { url: this.url, comp: this.comp });
        }
        if (comp.key == "NakitAkis") {
          addComponent("nakit-Akis");
        }
        if (comp.key == "CreateUnsuitability") {
          addComponent("add-unsuitability");
        }
        if (comp.key == "CreateIadeUygunsuzluk") {
          addComponent("add-iadeuygunsuzluk");
        }
        if (comp.key == "IadeUygunsuzluklariList") {
          addComponent("iadeUygunsuzluklari-List", {
            url: this.url,
            comp: this.comp,
          });
        }

        // All other comp.key based components - using a mapping for cleaner code
        const componentMap = {
          // Tex components
          TexCariKartTanimlari: {
            name: "tex-cariKartTanimlari",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariEkstrafor: {
            name: "tex-stokKartTanimlariEkstrafor",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariEkstraforUBOM: {
            name: "tex-stokKartTanimlariEkstraforUBOM",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariEkstraforPBOM: {
            name: "tex-stokKartTanimlariEkstraforPBOM",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariIplik: {
            name: "tex-stokKartTanimlariIplik",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariCozgu: {
            name: "tex-stokKartTanimlariCozgu",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariBoyaKimyasal: {
            name: "tex-stokKartTanimlariBoyaKimyasal",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariApretan: {
            name: "tex-stokKartTanimlariApretan",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariYardimciMalzeme: {
            name: "tex-stokKartTanimlariYardimciMalzeme",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariSacak: {
            name: "tex-stokKartTanimlariSacak",
            props: ["tasinacakveri", "comp"],
          },
          TexStokKartTanimlariKordon: {
            name: "tex-stokKartTanimlariKordon",
            props: ["tasinacakveri", "comp"],
          },
          TexSatisSiparisi: {
            name: "tex-satisSiparisi",
            props: ["tasinacakveri", "comp"],
          },
          TexSatisSiparisListesi: {
            name: "tex-satisSiparisListesi",
            props: ["tasinacakveri", "comp"],
          },
          SatisAkibetRaporu01: {
            name: "satis-akibetRaporu01",
            props: ["tasinacakveri", "comp"],
          },
          TexSatinAlmaSiparisi: {
            name: "tex-satinAlmaSiparisi",
            props: ["tasinacakveri", "comp"],
          },
          TexSatinAlmaSiparisListesi: {
            name: "tex-satinAlmaSiparisListesi",
            props: ["tasinacakveri", "comp"],
          },
          OperatorTanimlari: {
            name: "operator-tanimlari",
            props: ["tasinacakveri", "comp"],
          },
          DepoTanimlari: {
            name: "depo-tanimlari",
            props: ["tasinacakveri", "comp"],
          },
          UretimFisiGirisi: {
            name: "uretim-fisiGirisi",
            props: ["tasinacakveri", "comp"],
          },
          TexUretimFisiGirisi: {
            name: "texuretim-fisiGirisi",
            props: ["tasinacakveri", "comp"],
          },
          UretimFisiSiparisSecimEkrani: {
            name: "uretim-fisiSiparisSecimEkrani",
            props: ["tasinacakveri", "comp"],
          },
          UretimFisiListele: {
            name: "uretim-fisiListele",
            props: ["tasinacakveri", "comp"],
          },
          SevkIrsaliyesi: {
            name: "sevk-irsaliyesi",
            props: ["tasinacakveri", "comp"],
          },
          SevkIrsaliyesiSiparisSecimEkrani: {
            name: "sevk-irsaliyesiSiparisSecimEkrani",
            props: ["tasinacakveri", "comp"],
          },
          SevkIrsaliyesiListele: {
            name: "sevk-irsaliyesiListele",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaIrsaliyesi: {
            name: "satinalma-irsaliyesi",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaIrsaliyesiSiparisSecimEkrani: {
            name: "satinalma-irsaliyesiSiparisSecimEkrani",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaIrsaliyesiEvrakAktarim: {
            name: "satinalma-irsaliyesiEvrakAktarim",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaIrsaliyesiListele: {
            name: "satinalma-irsaliyesiListele",
            props: ["tasinacakveri", "comp"],
          },
          StokAcilisFisi: {
            name: "stok-acilisFisi",
            props: ["tasinacakveri", "comp"],
          },
          StokDurumRaporu: {
            name: "stok-durumRaporu",
            props: ["tasinacakveri", "comp"],
          },
          StokGirisFisi: {
            name: "stok-girisFisi",
            props: ["tasinacakveri", "comp"],
          },
          StokCikisFisi: {
            name: "stok-cikisFisi",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaIadeIrsaliyesi: {
            name: "satinalma-iadeIrsaliyesi",
            props: ["tasinacakveri", "comp"],
          },
          SatisIadeIrsaliyesi: {
            name: "satis-iadeIrsaliyesi",
            props: ["tasinacakveri", "comp"],
          },
          OnGorulenGiderler: {
            name: "sistem-OnGorulenGiderler",
            props: ["tasinacakveri", "comp"],
          },
          SatinalmaSiparisiOnay: {
            name: "onay-SatinalmaSiparisiOnay",
            props: ["tasinacakveri", "comp"],
          },
          FoSatisTeklif: {
            name: "satis-FoSatisTeklif",
            props: ["tasinacakveri", "comp"],
          },
          UretimSiparisFormu: {
            name: "uretim-SiparisFormu",
            props: ["tasinacakveri", "comp"],
          },
          UretimSiparisIsListesi: {
            name: "uretim-SiparisIsListesi",
            props: ["tasinacakveri", "comp"],
          },
          ProformaInvoice: {
            name: "satis-ProformaInvoice",
            props: ["tasinacakveri", "comp"],
          },
          ProformaInvoiceList: {
            name: "satis-ProformaInvoiceList",
            props: ["tasinacakveri", "comp"],
          },
          ProformaCreate: {
            name: "satis-ProformaCreate",
            props: ["tasinacakveri", "comp"],
          },
          ProformaCreated: {
            name: "satis-ProformaCreated",
            props: ["tasinacakveri", "comp"],
          },
          GrupKoduTanimlari: {
            name: "sabit-GrupKoduTanimlari",
            props: ["tasinacakveri", "comp"],
          },
          USSStokDevirRaporuParametreleri: {
            name: "sabit-USSStokDevirRaporuParametreleri",
            props: ["tasinacakveri", "comp"],
          },
          ProformaMailTanimlari: {
            name: "sabit-ProformaMailTanimlari",
            props: ["tasinacakveri", "comp"],
          },
          OyuncakStokTablosuTanimlari: {
            name: "sabit-OyuncakStokTablosuTanimlari",
            props: ["tasinacakveri", "comp"],
          },
          UcantaySisnetSistemStokDevirRaporu: {
            name: "ucantay-SisnetSistemStokDevirRaporu",
            props: ["tasinacakveri", "comp"],
          },
          SistemPazarlamaSatislari: {
            name: "ucantay-SistemPazarlamaSatislari",
            props: ["tasinacakveri", "comp"],
          },

          SisnetBayiStoklari: {
            name: "ucantay-SisnetBayiStoklari",
            props: ["tasinacakveri", "comp"],
          },
          SisnetSatislari: {
            name: "ucantay-SisnetSatislari",
            props: ["tasinacakveri", "comp"],
          },
          SisnetAracStoklari: {
            name: "ucantay-SisnetAracStoklari",
            props: ["tasinacakveri", "comp"],
          },
          AvansFormuLogo: { name: "avans-formu-logo", props: ["comp"] },
          MagazaSatis: { name: "magazaSatis", props: ["comp"] },
          MagazaSatis2: { name: "magazaSatis2", props: ["comp"] },
          LogoCariKartTanimlari: {
            name: "logoCariKartTanimlari",
            props: ["comp"],
          },

          MagazaGecmisSiparisler: {
            name: "magaza-GecmisSiparisler",
            props: ["comp"],
          },
          MalzemeTalepOlustur: {
            name: "malzeme-talep-olustur",
            props: ["comp"],
          },
          LokasyonOnerileri: { name: "lokasyon-onerileri", props: ["comp"] },
          MalzemeTalepFisleri: {
            name: "malzeme-talep-fisleri",
            props: ["comp"],
          },
          LokasyonGoruntuleme: { name: "lokasyon-goruntule", props: ["comp"] },
          LokasyonGoruntulemeEkstra: {
            name: "lokasyon-goruntule-ekstra",
            props: ["comp"],
          },
          OyuncakStokTablosuUcantay: {
            name: "ithalat-stoklari",
            props: ["comp"],
          },
          KrediTakip: { name: "kredi-takip", props: ["comp"] },
          EmailSablonTanimla: { name: "email-sablon-tanimla", props: ["comp"] },
          TopluMailGonderimi: { name: "toplu-mail-gonderimi", props: ["comp"] },
          TopluMailOturumlari: {
            name: "toplu-mail-oturumlari",
            props: ["comp"],
          },
          OperasyonBildirimUretimEmirleri: {
            name: "operasyon-bildirim-uretim-emirleri",
            props: ["comp"],
          },
          OperasyonBildirimEtiketCikar: {
            name: "operasyon-bildirim-etiket-cikar",
            props: ["comp"],
          },
          OperasyonSureTakip: { name: "operasyon-sure-takip", props: ["comp"] },
          UretimFisiTakip: {
            name: "uretim-fisi-takip",
            props: ["url", "comp"],
          },
          "uretim-fisi-takip": {
            name: "uretim-fisi-takip",
            props: ["url", "comp"],
          },
          UretimProgrami: { name: "uretim-programi", props: ["comp"] },
          CalismaBildirimi10: { name: "calisma-bildirimi", props: ["comp"] },
          SevkEmirleri: { name: "sevk-emirleri", props: ["comp"] },
          SevkEmirleriRaporu: { name: "sevk-emirleri-raporu", props: ["comp"] },
          OlusturulmusSevkEmirleri: {
            name: "olusturulmus-sevk-emirleri",
            props: ["comp"],
          },
          SenkronFisKontrolu: { name: "senkron-fis-kontrolu", props: ["comp"] },
          LogoStokKontrol01: { name: "logo-stokkontrol01", props: ["comp"] },
          GelirGiderTakip: { name: "gelir-gider-takip", props: ["comp"] },
          UretimKayitlari: { name: "operasyon-kayitlari", props: ["comp"] },
          TurnOverHedefRaporu: { name: "turn-over", props: ["comp"] },
          TurnOverHedefRaporuParametreleri: {
            name: "turn-over-parameter",
            props: ["comp"],
          },
          ButceHedefTanimlari: {
            name: "butce-hedef-tanimlari",
            props: ["comp"],
          },
          ButceHedefTanimlariHatBazli: {
            name: "butce-hedef-tanimlari-hat-bazli",
            props: ["comp"],
          },
          ButceHedefTanimlariMusteriBazli: {
            name: "butce-hedef-tanimlari-musteri-bazli",
            props: ["comp"],
          },
          KaliteOnayMalKabul: {
            name: "kalite-onay-mal-kabul",
            props: ["comp"],
          },
          CalismaBildirimEtiket: {
            name: "calisma-bildirim-etiket",
            props: ["comp"],
          },
          UretimFisiKayitlari: {
            name: "uretim-fisi-kayitlari",
            props: ["comp"],
          },
          SarfMiktarRaporu: { name: "sarf-miktar-raporu", props: ["comp"] },
          FireMiktarRaporu: { name: "fire-miktar-raporu", props: ["comp"] },
          SayimDetayListesi: { name: "sayim-detay-listesi", props: ["comp"] },
          SayimOzetListesi: { name: "sayim-ozet-listesi", props: ["comp"] },
          SayimGenelListesi: { name: "sayim-genel-listesi", props: ["comp"] },
          SayimMukayeseRaporu: {
            name: "sayim-mukayese-raporu",
            props: ["comp"],
          },
          "3BoyutluLokasyon": { name: "boyutlu-lokasyon", props: ["comp"] },
          MalKabulDuzeltme: { name: "mal-kabul-duzeltme", props: ["comp"] },
          LogoSatinAlmaSiparisi: {
            name: "satin-alma-siparis-logo",
            props: ["comp"],
          },
          PlakaPaletYukleme: {
            name: "plaka-palet-yukleme",
            props: ["comp"],
          },
          LogoSatisSiparisleri: {
            name: "logo-satis-siparisleri",
            props: ["comp"],
          },
          LogoStokKartTanimlari: {
            name: "logo-stok-kart-tanimlari",
            props: ["comp"],
          },
          SatinAlmaTalepOnay: {
            name: "satin-alma-talep-onay",
            props: ["comp"],
          },
          CalismaSayfasi: { name: "calisma-sayfasi", props: ["comp"] },
          MasrafFormu: { name: "masraf-formu", props: ["comp"] },
          SatisSiparisleri: { name: "satis-siparisleri", props: ["comp"] },
          SatisTeklifleri: { name: "satis-teklifleri", props: ["comp"] },
          UcantayStokHareketRaporu: {
            name: "ucantay-stok-hareket-raporu",
            props: ["comp"],
          },
          DSSRaporuParametreleri: {
            name: "dssraporu-parametreleri",
            props: ["comp"],
          },
          RenkveEbatTalepleri: { name: "renk-ebat-talepleri", props: ["comp"] },
          SatinalmaSiparisi: { name: "satin-alma-siparisi", props: ["comp"] },
          SatinalmaSiparisListesi: {
            name: "satin-alma-siparisi-listesi",
            props: ["comp"],
          },
          StokHareketleriRaporu: {
            name: "stok-hareketleriRaporu",
            props: ["tasinacakveri", "comp"],
          },
          StokKartiHiyerarsisi: {
            name: "stok-karti-hiyerarsisi",
            props: ["comp"],
          },
          SiparisToplama2Web: {
            name: "siparis-toplama2-web",
            props: ["comp"],
          },
          SiparisToplamaSevk: {
            name: "siparis-toplama-sevk",
            props: ["comp"],
          },
          BekleyenGrafikler: { name: "bekleyen-grafikler", props: ["comp"] },
          GrafikUretım: { name: "grafik-uretim-bivas", props: ["comp"] },
          BicakTalepleri: { name: "bicak-talepleri", props: ["comp"] },
          DepodanDepoyaTransferRaporu: {
            name: "depodan-depoya-transfer",
            props: ["comp"],
          },
          SKTGecenUrunler: { name: "skt-gecen-urunler", props: ["comp"] },
          USSRaporuBayivePlesiyerBazli: {
            name: "uss-raporu-bayi",
            props: ["comp"],
          },
          izinSurecleri: { name: "izin-surecleri", props: ["comp"] },
          SatisSiparisi: { name: "satis-siparisi", props: ["comp"] },
          SatisSiparisListesi: {
            name: "satis-siparisi-listesi",
            props: ["comp"],
          },
          FiyatListesi: { name: "fiyat-listesi", props: ["comp"] },
          MPSIsEmri: { name: "mps-is-emri", props: ["comp"] },
          MPSIsEmriListesi: { name: "mps-is-emri-listesi", props: ["comp"] },
          AnaUretimCizelgesi: { name: "ana-uretim-cizelgesi", props: ["comp"] },

          FiyatListesiSatirlari: {
            name: "fiyat-listesi-satirlari",
            props: ["comp"],
          },
          UrunAgaci: { name: "urun-agaci", props: ["comp"] },
          UrunAgaciListesi: { name: "urun-agaci-listesi", props: ["comp"] },
          ZiyaretciGirisCikisTakibi: {
            name: "ziyaretci-giris-cikis-takibi",
            props: ["comp"],
          },
          UretimRevizyonTeklifi: {
            name: "uretim-revizyon-teklifi",
            props: ["comp"],
          },
          UretimRevizyonListesi: {
            name: "uretim-revizyon-listesi",
            props: ["comp"],
          },
          ExtIsEmriOlustur: {
            name: "ext-is-emri-olustur",
            props: ["comp"],
          },
          LogoStandartMaliyet: {
            name: "logo-standart-maliyet",
            props: ["comp"],
          },
          OperasyonTanimlari: { name: "operasyon-tanimlari", props: ["comp"] },
          TezgahTanimlari: { name: "tezgah-tanimlari", props: ["comp"] },
          UretimFisiKesme: { name: "uretim-fisi-kesme", props: ["comp"] },
          SayimEnvanterListesi: {
            name: "sayim-envanter-listesi",
            props: ["comp"],
          },
          IcSatinAlmaTalebi: { name: "ic-satin-alma-talebi", props: ["comp"] },
          HammaddeMaliyetTanimi: {
            name: "hammadde-maliyet-tanimi",
            props: ["comp"],
          },
          PeriyodikSayimMukayese: {
            name: "periyodik-sayim-mukayese",
            props: ["comp"],
          },
          SiparisSureTakip: { name: "siparis-sure-takip", props: ["comp"] },
          FiyatOnayla: { name: "fiyat-onay", props: ["comp"] },
          SiparisSureTakipRaporu: {
            name: "siparis-sure-takip-raporu",
            props: ["comp"],
          },
          VukuatTutanakKayit: { name: "vukuat-tutanak-kayit", props: ["comp"] },
          GerceklesenSevkRaporu: {
            name: "gerceklesen-sevk-raporu",
            props: ["comp"],
          },
          OkutTuket: { name: "okut-tuket", props: ["comp"] },
          OkutTuket2: { name: "okut-tuket-2", props: ["comp"] },
          OkutTuketIndirilenStoklar: {
            name: "okut-tuket-indirilen-stoklar",
            props: ["comp"],
          },
          OperasyonFireBildirim: {
            name: "operasyon-fire-bildirim",
            props: ["comp"],
          },
          BolmeEtiketlemeWeb: { name: "bolme-etiketleme-web", props: ["comp"] },
          SiparisUretimBildirimi: {
            name: "siparis-uretim-bildirimi",
            props: ["comp"],
          },
          DepodanDepoyaTransferWeb: {
            name: "depodan-depoya-transfer-web",
            props: ["comp"],
          },
          MalzemeTalepleriAlaska: {
            name: "malzeme-talepleri-alaska",
            props: ["comp"],
          },
          B2BDelistUrunListesi: {
            name: "b2b-delist-urun-listesi",
            props: ["comp"],
          },
          IsListesi: { name: "is-listesi", props: ["comp"] },
          Stok20: { name: "stok-20", props: ["comp"] },
          ProjeTakip: { name: "proje-takip", props: ["comp"] },
          IstiraklerStokDevirRaporu: {
            name: "istirakler-stok-devir-raporu",
            props: ["comp"],
          },
          IstiraklerStokDevirRaporu2: {
            name: "istirakler-stok-devir-raporu2",
            props: ["comp"],
          },
          IstiraklerStokDevirRaporuParametreleri: {
            name: "istirakler-stok-devir-raporu-parametreleri",
            props: ["comp"],
          },
          IstiraklerIngiltereStokveSatislari: {
            name: "istirakler-ingiltere-stok-satislar",
            props: ["comp"],
          },
          IstiraklerPolonyaStokveSatislari: {
            name: "istirakler-polonya-stok-satislari",
            props: ["comp"],
          },
          IhtiyacPlanlama: { name: "ihtiyac-planlama", props: ["comp"] },
          CariBazliIhtiyacPlanlama: {
            name: "cari-bazli-ihtiyac-planlama",
            props: ["comp"],
          },

          UretimeMasrafPaylariDagitimi: {
            name: "uretime-masraf-paylari-dagitimi",
            props: ["comp"],
          },
          StokKartTanimlari: { name: "stok-kart-tanimlari", props: ["comp"] },
          MalzemeTalebiOlustur2: {
            name: "malzeme-talebi-olustur2",
            props: ["comp"],
          },
          KaliteKontrolPlaniTanimlari: {
            name: "kalite-kontrol-plani-tanimlari",
            props: ["comp"],
          },
          GrupKoduTanimlariKlasik: {
            name: "grup-kodu-tanimlari-klasik",
            props: ["comp"],
          },
          TopluStokKartiTanimlari: {
            name: "toplu-stok-kart-tanimlari",
            props: ["comp"],
          },
          MusteriTemsilcisiYonetimi: {
            name: "musteri-temsilcisi-yonetimi",
            props: ["comp"],
          },
          MpsUretimBildirimi: { name: "mps-uretim-bildirimi", props: ["comp"] },
          MpsUretimBildirimi2: {
            name: "mps-uretim-bildirimi2",
            props: ["comp"],
          },
          IthalatMaliyetHesaplama: {
            name: "ithalat-maliyet-hesaplama",
            props: ["comp"],
          },
          GidaSatisSiparisi: { name: "gida-satis-siparisi", props: ["comp"] },
          D7KisListesi: { name: "d7k-is-listesi", props: ["comp"] },
          CalismaSaatiRaporu: {
            name: "calisma-saati-raporu",
            props: ["url", "comp"],
          },
          CalismaSaatiBarChar: {
            name: "calisma-saati-raporu",
            props: ["url", "comp"],
          },
          PlastikMaliyetHesaplama: {
            name: "plastik-maliyet-hesaplama",
            props: ["comp"],
          },
          IcSatinalmaSiparisiListesi: {
            name: "ic-satinalma-talebi-listesi",
            props: ["comp"],
          },
          MalzemeIhtiyacPlanlama: {
            name: "malzeme-ihtiyac-planlama",
            props: ["comp"],
          },
          SiparisMaliyetAnalizi: {
            name: "siparis-maliyet-analizi",
            props: ["comp"],
          },
          SiparisIhtiyacPlanlama: {
            name: "siparis-ihtiyac-planlama",
            props: ["comp"],
          },
          TemsilciDegerlendirmeYonetimi: {
            name: "temsilci-degerlendirme-yonetimi",
            props: ["comp"],
          },
          MusteriSikayetVeOneriYonetimi: {
            name: "musteri-sikayet-ve-oneri-yonetimi",
            props: ["comp"],
          },
          OngoruListeleOlustur: {
            name: "ongoru-listele-olustur",
            props: ["comp"],
          },
          KombineSatisSiparisi: {
            name: "kombine-satis-siparisi",
            props: ["comp"],
          },
          ScadaBildirim: { name: "scada-bildirim", props: ["comp"] },
          D7KKullaniciTakipSistemi: {
            name: "kullanici-takip-sistemi",
            props: ["comp"],
          },
          MusteriAnalizi: { name: "musteri-analizi", props: ["comp"] },
          AktarimKontrol: { name: "aktarim-kontrol", props: ["comp"] },
          ScadaRapor: { name: "scada-rapor", props: ["comp"] },
          SatinalmaFaturaOnay: {
            name: "satinalma-fatura-onay",
            props: ["comp"],
          },
          SatisIrsaliyeKaliteGirisi: {
            name: "satis-irsaliye-kalite-giris",
            props: ["comp"],
          },
          SatinalmaKaliteGirisi: {
            name: "satinalma-kalite-giris",
            props: ["comp"],
          },
          UretimEmriKaliteGirisi: {
            name: "uretim-kalite-giris",
            props: ["comp"],
          },
          OnayTakipEkrani: { name: "onay-takip-ekrani", props: ["comp"] },
          VardiyaKapasiteleri: {
            name: "vardiya-kapasiteleri",
            props: ["comp"],
          },
          AylaraGoreYillikTanimlar: {
            name: "aylara-gore-yillik-tanimlar",
            props: ["comp"],
          },
          SevkEmri2: { name: "sevk-emri-2", props: ["comp"] },
          OlusturulmusSevkEmirleri2: {
            name: "olusturulmus-sevk-emri-2",
            props: ["comp"],
          },
          PaletMiktarDuzenle: { name: "palet-miktar-duzenle", props: ["comp"] },
          ScadaAktarim: { name: "scada-aktarim", props: ["comp"] },
          SatislarinDIBBTuketimi: {
            name: "satislarin-dibb-tuketimi",
            props: ["comp"],
          },
          Uts1: { name: "uts-1", props: ["comp"] },
          Uts2: { name: "uts-2", props: ["comp"] },
          AdreslemeWeb: { name: "adresleme-web", props: ["comp"] },
          Uts3: { name: "uts-3", props: ["comp"] },
          MontajUretimSistemi: { name: "montaj-urt-sis", props: ["comp"] },
          FazlaTuketimKontrol: {
            name: "fazla-tuketim-kontrol",
            props: ["comp"],
          },
          SatinalmaTeklif: { name: "satinalma-teklif", props: ["comp"] },
          SatinalmaTeklifListesi: {
            name: "satinalma-teklif-listesi",
            props: ["comp"],
          },
          PiyasaArastirmaOnayFormu: {
            name: "piyasa-arastirma-onay",
            props: ["comp"],
          },
          StokRaporuPivot: { name: "stok-raporu-pivot", props: ["comp"] },
          StokRaporuPivotKarsilastirma: {
            name: "stok-raporu-pivot-karsilastirma",
            props: ["comp"],
          },
          UretimSarfEvrakKarsilastirma: {
            name: "uretim-sarf-evrak-karsilastirma",
            props: ["comp"],
          },
          VakumIsEmriOlusturma: { name: "vakum-is-emri", props: ["comp"] },
          CariHesapFisi: { name: "cari-hesap-fisi", props: ["comp"] },
          BolmeEtiketlemeUts: { name: "bolme-etiketleme-uts", props: ["comp"] },
          ProjeTanimlari: { name: "proje-tanimlari", props: ["comp"] },
          PaketlemeEtiketSistemi: {
            name: "paketleme-etiket-sistemi",
            props: ["comp"],
          },
          TezgahPlanlama: { name: "tezgah-planlama", props: ["comp"] },

          IsEmriOlusturma: { name: "is-emri-olusturma", props: ["comp"] },
          SatistanIade: { name: "satistan-iade", props: ["comp"] },
          SiparisBul: { name: "siparis-bul", props: ["comp"] },
          KullaniciTanimlari: { name: "kullanici-tanimlari", props: ["comp"] },
          YetkiTanimlari: { name: "yetki-tanimlari", props: ["comp"] },
          StokDevirHizi: { name: "stok-devir-hizi", props: ["comp"] },
          KapasiteRaporu: { name: "kapasite-raporu", props: ["comp"] },
          WebSatisSiparisleri: {
            name: "web-satis-siparisleri",
            props: ["comp"],
          },
          KaliteRaporlari: { name: "kalite-raporlari", props: ["comp"] },
          CariSiparisRaporu: { name: "cari-siparis-raporu", props: ["comp"] },
          SayimGirisWeb: { name: "sayim-giris-web", props: ["comp"] },
          KullaniciSirketTanimlari: {
            name: "kullanici-sirket-tanimlari",
            props: ["comp"],
          },
          WebSatisSiparisOnay: {
            name: "web-satis-siparis-onay",
            props: ["comp"],
          },
          CariHesapExtresi: { name: "cari-hesap-extresi", props: ["comp"] },
          WebSatistanIadeOnay: {
            name: "web-satistan-iade-onay",
            props: ["comp"],
          },
          B2BKullanicilar: { name: "b2b-kullanici-duzenle", props: ["comp"] },
          urunler: { name: "b2b-urunler", props: ["comp"] },
          siparislerim: { name: "b2b-siparislerim", props: ["comp"] },
          tekliftopla: { name: "b2b-teklif-topla", props: ["comp"] },
          cariHesap: { name: "b2b-cari-hesap", props: ["comp"] },
          AddSalesActivity: { name: "crm-added", props: ["comp"] },
          AlacakYaslandirmaWeb: {
            name: "alacak-yaslandirma-web",
            props: ["comp"],
          },
          Stok20List: { name: "stok-20-list", props: ["comp"] },
          StokKullanilabilirlikRaporu: {
            name: "stok-kullanilabilirlik-raporu",
            props: ["comp"],
          },
          UTS4: { name: "uts-4", props: ["comp"] },
          IcSatinalmaTalebiLogo: {
            name: "ic-satinalma-talebi-logo",
            props: ["comp"],
          },
          SatisRaporu: { name: "satis-raporu", props: ["comp"] },
          YeniUygunsuzluk: {
            name: "yeni-uygunsuzluk",
            props: ["comp"],
          },
          IsemriOlusturSrl: { name: "isemri-olustur-srl", props: ["comp"] },
        };

        // Check component map
        const mapped =
          componentMap[compKey] || componentMap[comp.key];
        if (mapped) {
          const propsObj = {};
          mapped.props.forEach((prop) => {
            if (prop === "tasinacakveri")
              propsObj.tasinacakveri = this.tasinacakveri;
            if (prop === "url") propsObj.url = this.url;
            if (prop === "comp") propsObj.comp = this.comp;
          });
          addComponent(mapped.name, propsObj);
        }
      }

      // Type 41 components
      if (type == 41 && comp.key) {
        if (comp.key == "TexStokKartiUrunAgaciTanimlariCozgu") {
          addComponent("tex-stokKartlariUrunAgaciCozgu", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariApretan") {
          addComponent("tex-stokKartlariUrunAgaciApretan", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorUretim") {
          addComponent("tex-stokKartlariUrunAgaciEkstratorUretim", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariEkstratorPaketleme") {
          addComponent("tex-stokKartlariUrunAgaciEkstratorPaketleme", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariSacakUretim") {
          addComponent("tex-stokKartlariUrunAgaciSacakUretim", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariSacakPaketleme") {
          addComponent("tex-stokKartlariUrunAgaciSacakPaketleme", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariKordonUretim") {
          addComponent("tex-stokKartlariUrunAgaciKordonUretim", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "TexStokKartiUrunAgaciTanimlariKordonPaketleme") {
          addComponent("tex-stokKartlariUrunAgaciKordonPaketleme", {
            tasinacakveri: this.tasinacakveri,
            comp: this.comp,
          });
        }
        if (comp.key == "MalzemeTalepFisleriDetaylari") {
          addComponent("malzeme-talep-fisleri-detaylari", { comp: this.comp });
        }
      }

      // Type 1801-1804 (Sina Tekstil)
      if (type == 1801 && comp.key == "SevkiyatRaporuTemel") {
        addComponent("rapor-sevkiyatRaporuTemel", { comp: this.comp });
      }
      if (type == 1802 && comp.key == "SevkiyatRaporuMusteri") {
        addComponent("rapor-sevkiyatRaporuMusteri", { comp: this.comp });
      }
      if (type == 1803 && comp.key == "SevkiyatRaporuUrun") {
        addComponent("rapor-sevkiyatRaporuUrun", { comp: this.comp });
      }
      if (type == 1804 && comp.key == "SevkiyatRaporuTemsilci") {
        addComponent("rapor-sevkiyatRaporuTemsilci", { comp: this.comp });
      }

      return components;
    },
  },
  created() {
    this.page = this.$route.params.paramsId;
    var uData = JSON.parse(localStorage.getItem("UserData"));
    //sadece menü bazında
    this.$http.post("Hareket", {
      menu: this.comp.name,
      platform: "Web",
    });

    this.$http
      .get(`v1/Account/UserActive?email=` + uData.email)
      .then((response) => {
        if (response.data == false) {
          localStorage.removeItem("UserToken");
        }
      });
  },
};
</script>

<style>
.con-vs-popup.fullscreen .vs-popup {
  width: 100%;
  height: auto;
}
.con-vs-popup .vs-popup {
  min-width: 85% !important;
}
</style>
