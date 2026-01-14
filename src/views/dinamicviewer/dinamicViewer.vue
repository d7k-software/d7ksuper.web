<template>
  <div>
    <grp-added
      v-if="type == 0 && page != null && page.includes('GetGraphics')"
    ></grp-added>
    <todo-added
      v-if="type == 0 && page != null && page.includes('GetTodo')"
    ></todo-added>

    <special-work-added
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SpecialCreate'"
      :comp="comp"
    />
    <special-worklist
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SpecialGetWorkFull'"
      :comp="comp"
    />
    <counting-add
      v-if="type == 0 && page != null && page.includes('GetCountings')"
    ></counting-add>
    <dinamic-table
      :tasinacakveri="tasinacakveri"
      v-if="type == 4 || type == 12"
      :url="url"
      :comp="comp"
    ></dinamic-table>
    <dinamic-master-table
      v-if="type == 6"
      :tasinacakveri="tasinacakveri"
      :url="url"
      :comp="comp"
    ></dinamic-master-table>
    <dinamic-pivot
      v-if="type == 5 || type == 13"
      :tasinacakveri="tasinacakveri"
      :url="url"
      :comp="comp"
    ></dinamic-pivot>
    <dinamic-stock
      v-if="type == 7"
      :url="url"
      :comp="comp"
      :tasinacakveri="tasinacakveri"
    ></dinamic-stock>
    <dinamic-apex-chart
      :tasinacakveri="tasinacakveri"
      v-if="type == 10"
      :url="url"
    ></dinamic-apex-chart>
    <dinamic-apex-column-chart
      :tasinacakveri="tasinacakveri"
      v-if="type == 11"
      :url="url"
    ></dinamic-apex-column-chart>
    <bench-identification
      v-if="comp.key === 'GetBenches'"
    ></bench-identification>
    <check-point v-if="comp.key === 'GetCheckPoints'"></check-point>
    <production-control v-if="comp.key === 'GetQuestions'"></production-control>
    <unsuitability-list
      v-if="type == 0 && comp.key == 'UnsuitabilityList'"
      :url="url"
      :comp="comp"
    ></unsuitability-list>

    <uygunsuzluklarim
      v-if="type == 0 && comp.key == 'Uygunsuzluklarim'"
      :url="url"
      :comp="comp"
    />
    <nakit-Akis v-if="type == 0 && comp.key == 'NakitAkis'" />
    <add-unsuitability v-if="type == 0 && comp.key == 'CreateUnsuitability'" />

    <add-iadeuygunsuzluk
      v-if="type == 0 && comp.key == 'CreateIadeUygunsuzluk'"
    />
    <iadeUygunsuzluklari-List
      v-if="type == 0 && comp.key == 'IadeUygunsuzluklariList'"
      :url="url"
      :comp="comp"
    ></iadeUygunsuzluklari-List>

    <!-- YELDA TEKSTİL -->

    <tex-cariKartTanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexCariKartTanimlari'"
      :comp="comp"
    />
    <tex-stokKartTanimlariEkstrafor
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariEkstrafor'"
      :comp="comp"
    />
    <tex-stokKartTanimlariEkstraforUBOM
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariEkstraforUBOM'"
      :comp="comp"
    />
    <tex-stokKartTanimlariEkstraforPBOM
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariEkstraforPBOM'"
      :comp="comp"
    />

    <tex-stokKartTanimlariIplik
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariIplik'"
      :comp="comp"
    />

    <tex-stokKartTanimlariCozgu
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariCozgu'"
      :comp="comp"
    />

    <tex-stokKartTanimlariBoyaKimyasal
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariBoyaKimyasal'"
      :comp="comp"
    />

    <tex-stokKartTanimlariApretan
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariApretan'"
      :comp="comp"
    />

    <tex-stokKartTanimlariYardimciMalzeme
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariYardimciMalzeme'"
      :comp="comp"
    />

    <tex-stokKartTanimlariSacak
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariSacak'"
      :comp="comp"
    />

    <tex-stokKartTanimlariKordon
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexStokKartTanimlariKordon'"
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciCozgu
      :tasinacakveri="tasinacakveri"
      v-if="type == 41 && comp.key == 'TexStokKartiUrunAgaciTanimlariCozgu'"
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciApretan
      :tasinacakveri="tasinacakveri"
      v-if="type == 41 && comp.key == 'TexStokKartiUrunAgaciTanimlariApretan'"
      :comp="comp"
    />
    <tex-stokKartlariUrunAgaciEkstratorUretim
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 &&
        comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorUretim'
      "
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciEkstratorPaketleme
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 &&
        comp.key == 'TexStokKartiUrunAgaciTanimlariEkstratorPaketleme'
      "
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciSacakUretim
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 && comp.key == 'TexStokKartiUrunAgaciTanimlariSacakUretim'
      "
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciSacakPaketleme
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 && comp.key == 'TexStokKartiUrunAgaciTanimlariSacakPaketleme'
      "
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciKordonUretim
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 && comp.key == 'TexStokKartiUrunAgaciTanimlariKordonUretim'
      "
      :comp="comp"
    />

    <tex-stokKartlariUrunAgaciKordonPaketleme
      :tasinacakveri="tasinacakveri"
      v-if="
        type == 41 &&
        comp.key == 'TexStokKartiUrunAgaciTanimlariKordonPaketleme'
      "
      :comp="comp"
    />

    <tex-satisSiparisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexSatisSiparisi'"
      :comp="comp"
    />

    <tex-satisSiparisListesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexSatisSiparisListesi'"
      :comp="comp"
    />

    <satis-akibetRaporu01
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatisAkibetRaporu01'"
      :comp="comp"
    />

    <tex-satinAlmaSiparisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexSatinAlmaSiparisi'"
      :comp="comp"
    />

    <tex-satinAlmaSiparisListesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexSatinAlmaSiparisListesi'"
      :comp="comp"
    />

    <operator-tanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'OperatorTanimlari'"
      :comp="comp"
    />
    <depo-tanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'DepoTanimlari'"
      :comp="comp"
    />
    <uretim-fisiGirisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UretimFisiGirisi'"
      :comp="comp"
    />

    <texuretim-fisiGirisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'TexUretimFisiGirisi'"
      :comp="comp"
    />
    <uretim-fisiSiparisSecimEkrani
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UretimFisiSiparisSecimEkrani'"
      :comp="comp"
    />

    <uretim-fisiListele
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UretimFisiListele'"
      :comp="comp"
    />

    <sevk-irsaliyesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SevkIrsaliyesi'"
      :comp="comp"
    />

    <sevk-irsaliyesiSiparisSecimEkrani
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SevkIrsaliyesiSiparisSecimEkrani'"
      :comp="comp"
    />

    <sevk-irsaliyesiListele
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SevkIrsaliyesiListele'"
      :comp="comp"
    />

    <satinalma-irsaliyesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaIrsaliyesi'"
      :comp="comp"
    />

    <satinalma-irsaliyesiSiparisSecimEkrani
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaIrsaliyesiSiparisSecimEkrani'"
      :comp="comp"
    />

    <satinalma-irsaliyesiEvrakAktarim
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaIrsaliyesiEvrakAktarim'"
      :comp="comp"
    />

    <satinalma-irsaliyesiListele
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaIrsaliyesiListele'"
      :comp="comp"
    />

    <stok-acilisFisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'StokAcilisFisi'"
      :comp="comp"
    />

    <stok-durumRaporu
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'StokDurumRaporu'"
      :comp="comp"
    />

    <stok-girisFisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'StokGirisFisi'"
      :comp="comp"
    />

    <stok-cikisFisi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'StokCikisFisi'"
      :comp="comp"
    />

    <satinalma-iadeIrsaliyesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaIadeIrsaliyesi'"
      :comp="comp"
    />

    <satis-iadeIrsaliyesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatisIadeIrsaliyesi'"
      :comp="comp"
    />

    <sistem-OnGorulenGiderler
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'OnGorulenGiderler'"
      :comp="comp"
    />

    <onay-SatinalmaSiparisiOnay
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SatinalmaSiparisiOnay'"
      :comp="comp"
    />

    <satis-FoSatisTeklif
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'FoSatisTeklif'"
      :comp="comp"
    />

    <uretim-SiparisFormu
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UretimSiparisFormu'"
      :comp="comp"
    />
    <uretim-SiparisIsListesi
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UretimSiparisIsListesi'"
      :comp="comp"
    />

    <satis-ProformaInvoice
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'ProformaInvoice'"
      :comp="comp"
    />
    <satis-ProformaInvoiceList
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'ProformaInvoiceList'"
      :comp="comp"
    />
    <satis-ProformaCreate
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'ProformaCreate'"
      :comp="comp"
    />
    <satis-ProformaCreated
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'ProformaCreated'"
      :comp="comp"
    />
    <sabit-GrupKoduTanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'GrupKoduTanimlari'"
      :comp="comp"
    />
    <sabit-USSStokDevirRaporuParametreleri
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'USSStokDevirRaporuParametreleri'"
      :comp="comp"
    />
    <sabit-ProformaMailTanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'ProformaMailTanimlari'"
      :comp="comp"
    />
    <sabit-OyuncakStokTablosuTanimlari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'OyuncakStokTablosuTanimlari'"
      :comp="comp"
    />

    <ucantay-SisnetSistemStokDevirRaporu
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'UcantaySisnetSistemStokDevirRaporu'"
      :comp="comp"
    />
    <ucantay-SistemPazarlamaSatislari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SistemPazarlamaSatislari'"
      :comp="comp"
    />
    <ucantay-SisnetBayiStoklari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SisnetBayiStoklari'"
      :comp="comp"
    />
    <ucantay-SisnetSatislari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SisnetSatislari'"
      :comp="comp"
    />
    <ucantay-SisnetAracStoklari
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'SisnetAracStoklari'"
      :comp="comp"
    />
    <avans-formu-logo
      v-if="type == 0 && comp.key == 'AvansFormuLogo'"
      :comp="comp"
    />

    <!-- SİNA TEKSTİL -->
    <rapor-sevkiyatRaporuTemel
      v-if="type == 1801 && comp.key == 'SevkiyatRaporuTemel'"
      :comp="comp"
    />
    <rapor-sevkiyatRaporuMusteri
      v-if="type == 1802 && comp.key == 'SevkiyatRaporuMusteri'"
      :comp="comp"
    />
    <rapor-sevkiyatRaporuUrun
      v-if="type == 1803 && comp.key == 'SevkiyatRaporuUrun'"
      :comp="comp"
    />
    <rapor-sevkiyatRaporuTemsilci
      v-if="type == 1804 && comp.key == 'SevkiyatRaporuTemsilci'"
      :comp="comp"
    />

    <magazaSatis v-if="type == 0 && comp.key == 'MagazaSatis'" :comp="comp" />

    <magaza-GecmisSiparisler
      v-if="type == 0 && comp.key == 'MagazaGecmisSiparisler'"
      :comp="comp"
    />

    <malzeme-talep-olustur
      v-if="type == 0 && comp.key == 'MalzemeTalepOlustur'"
      :comp="comp"
    />

    <lokasyon-onerileri
      v-if="type == 0 && comp.key == 'LokasyonOnerileri'"
      :comp="comp"
    />

    <malzeme-talep-fisleri
      v-if="type == 0 && comp.key == 'MalzemeTalepFisleri'"
      :comp="comp"
    />
    <malzeme-talep-fisleri-detaylari
      v-if="type == 41 && comp.key == 'MalzemeTalepFisleriDetaylari'"
      :comp="comp"
    />

    <section-view v-if="type == 17" :url="url" :comp="comp" />

    <lokasyon-goruntule
      v-if="type == 0 && comp.key == 'LokasyonGoruntuleme'"
      :comp="comp"
    />
    <lokasyon-goruntule-ekstra
      v-if="type == 0 && comp.key == 'LokasyonGoruntulemeEkstra'"
      :comp="comp"
    />
    <ithalat-stoklari
      v-if="type == 0 && comp.key == 'OyuncakStokTablosuUcantay'"
      :comp="comp"
    />
    <kredi-takip v-if="type == 0 && comp.key == 'KrediTakip'" :comp="comp" />
    <email-sablon-tanimla
      v-if="type == 0 && comp.key == 'EmailSablonTanimla'"
      :comp="comp"
    />
    <toplu-mail-gonderimi
      v-if="type == 0 && comp.key == 'TopluMailGonderimi'"
      :comp="comp"
    />
    <toplu-mail-oturumlari
      v-if="type == 0 && comp.key == 'TopluMailOturumlari'"
      :comp="comp"
    />

    <operasyon-bildirim-uretim-emirleri
      v-if="type == 0 && comp.key == 'OperasyonBildirimUretimEmirleri'"
      :comp="comp"
    />
    <operasyon-bildirim-etiket-cikar
      v-if="type == 0 && comp.key == 'OperasyonBildirimEtiketCikar'"
      :comp="comp"
    />
    <operasyon-sure-takip
      v-if="type == 0 && comp.key == 'OperasyonSureTakip'"
      :comp="comp"
    />

    <uretim-programi
      v-if="type == 0 && comp.key == 'UretimProgrami'"
      :comp="comp"
    />

    <calisma-bildirimi
      v-if="type == 0 && comp.key == 'CalismaBildirimi10'"
      :comp="comp"
    />
    <sevk-emirleri
      v-if="type == 0 && comp.key == 'SevkEmirleri'"
      :comp="comp"
    />
    <sevk-emirleri-raporu
      v-if="type == 0 && comp.key == 'SevkEmirleriRaporu'"
      :comp="comp"
    />

    <olusturulmus-sevk-emirleri
      v-if="type == 0 && comp.key == 'OlusturulmusSevkEmirleri'"
      :comp="comp"
    />

    <senkron-fis-kontrolu
      v-if="type == 0 && comp.key == 'SenkronFisKontrolu'"
      :comp="comp"
    />
    <logo-stokkontrol01
      v-if="type == 0 && comp.key == 'LogoStokKontrol01'"
      :comp="comp"
    />

    <gelir-gider-takip
      v-if="type == 0 && comp.key == 'GelirGiderTakip'"
      :comp="comp"
    />
    <operasyon-kayitlari
      v-if="type == 0 && comp.key == 'UretimKayitlari'"
      :comp="comp"
    />

    <turn-over
      v-if="type == 0 && comp.key == 'TurnOverHedefRaporu'"
      :comp="comp"
    />
    <turn-over-parameter
      v-if="type == 0 && comp.key == 'TurnOverHedefRaporuParametreleri'"
      :comp="comp"
    />

    <butce-hedef-tanimlari
      v-if="type == 0 && comp.key == 'ButceHedefTanimlari'"
      :comp="comp"
    />
    <butce-hedef-tanimlari-hat-bazli
      v-if="type == 0 && comp.key == 'ButceHedefTanimlariHatBazli'"
      :comp="comp"
    />
    <butce-hedef-tanimlari-musteri-bazli
      v-if="type == 0 && comp.key == 'ButceHedefTanimlariMusteriBazli'"
      :comp="comp"
    />

    <kalite-onay-mal-kabul
      v-if="type == 0 && comp.key == 'KaliteOnayMalKabul'"
      :comp="comp"
    />
    <calisma-bildirim-etiket
      v-if="type == 0 && comp.key == 'CalismaBildirimEtiket'"
      :comp="comp"
    />
    <uretim-fisi-kayitlari
      v-if="type == 0 && comp.key == 'UretimFisiKayitlari'"
      :comp="comp"
    />
    <sarf-miktar-raporu
      v-if="type == 0 && comp.key == 'SarfMiktarRaporu'"
      :comp="comp"
    />
    <fire-miktar-raporu
      v-if="type == 0 && comp.key == 'FireMiktarRaporu'"
      :comp="comp"
    />
    <sayim-detay-listesi
      v-if="type == 0 && comp.key == 'SayimDetayListesi'"
      :comp="comp"
    />
    <sayim-ozet-listesi
      v-if="type == 0 && comp.key == 'SayimOzetListesi'"
      :comp="comp"
    />
    <sayim-genel-listesi
      v-if="type == 0 && comp.key == 'SayimGenelListesi'"
      :comp="comp"
    />
    <sayim-mukayese-raporu
      v-if="type == 0 && comp.key == 'SayimMukayeseRaporu'"
      :comp="comp"
    />
    <boyutlu-lokasyon
      v-if="type == 0 && comp.key == '3BoyutluLokasyon'"
      :comp="comp"
    />
    <mal-kabul-duzeltme
      v-if="type == 0 && comp.key == 'MalKabulDuzeltme'"
      :comp="comp"
    />

    <satin-alma-siparis-logo
      v-if="type == 0 && comp.key == 'LogoSatinAlmaSiparisi'"
      :comp="comp"
    />

    <satin-alma-talep-onay
      v-if="type == 0 && comp.key == 'SatinAlmaTalepOnay'"
      :comp="comp"
    />
    <calisma-sayfasi
      v-if="type == 0 && comp.key == 'CalismaSayfasi'"
      :comp="comp"
    />
    <masraf-formu v-if="type == 0 && comp.key == 'MasrafFormu'" :comp="comp" />
    <satis-siparisleri
      v-if="type == 0 && comp.key == 'SatisSiparisleri'"
      :comp="comp"
    />
    <satis-teklifleri
      v-if="type == 0 && comp.key == 'SatisTeklifleri'"
      :comp="comp"
    />

    <ucantay-stok-hareket-raporu
      v-if="type == 0 && comp.key == 'UcantayStokHareketRaporu'"
      :comp="comp"
    />
    <dssraporu-parametreleri
      v-if="type == 0 && comp.key == 'DSSRaporuParametreleri'"
      :comp="comp"
    />

    <renk-ebat-talepleri
      v-if="type == 0 && comp.key == 'RenkveEbatTalepleri'"
      :comp="comp"
    />
    <satin-alma-siparisi
      v-if="type == 0 && comp.key == 'SatinalmaSiparisi'"
      :comp="comp"
    />
    <satin-alma-siparisi-listesi
      v-if="type == 0 && comp.key == 'SatinalmaSiparisListesi'"
      :comp="comp"
    />

    <stok-hareketleriRaporu
      :tasinacakveri="tasinacakveri"
      v-if="type == 0 && comp.key == 'StokHareketleriRaporu'"
      :comp="comp"
    />
    <bekleyen-grafikler
      v-if="type == 0 && comp.key == 'BekleyenGrafikler'"
      :comp="comp"
    />
    <grafik-uretim-bivas
      v-if="type == 0 && comp.key == 'GrafikUretım'"
      :comp="comp"
    />
    <bicak-talepleri
      v-if="type == 0 && comp.key == 'BicakTalepleri'"
      :comp="comp"
    />

    <depodan-depoya-transfer
      v-if="type == 0 && comp.key == 'DepodanDepoyaTransferRaporu'"
      :comp="comp"
    />
    <skt-gecen-urunler
      v-if="type == 0 && comp.key == 'SKTGecenUrunler'"
      :comp="comp"
    />
    <uss-raporu-bayi
      v-if="type == 0 && comp.key == 'USSRaporuBayivePlesiyerBazli'"
      :comp="comp"
    />

    <izin-surecleri
      v-if="type == 0 && comp.key == 'izinSurecleri'"
      :comp="comp"
    />

    <satis-siparisi
      v-if="type == 0 && comp.key == 'SatisSiparisi'"
      :comp="comp"
    />
    <satis-siparisi-listesi
      v-if="type == 0 && comp.key == 'SatisSiparisListesi'"
      :comp="comp"
    />
    <fiyat-listesi
      v-if="type == 0 && comp.key == 'FiyatListesi'"
      :comp="comp"
    />
    <mps-is-emri v-if="type == 0 && comp.key == 'MPSIsEmri'" :comp="comp" />
    <fiyat-listesi-satirlari
      v-if="type == 0 && comp.key == 'FiyatListesiSatirlari'"
      :comp="comp"
    />

    <urun-agaci v-if="type == 0 && comp.key == 'UrunAgaci'" :comp="comp" />

    <urun-agaci-listesi
      v-if="type == 0 && comp.key == 'UrunAgaciListesi'"
      :comp="comp"
    />

    <ziyaretci-giris-cikis-takibi
      v-if="type == 0 && comp.key == 'ZiyaretciGirisCikisTakibi'"
      :comp="comp"
    />

    <uretim-revizyon-teklifi
      v-if="type == 0 && comp.key == 'UretimRevizyonTeklifi'"
      :comp="comp"
    />
    <uretim-revizyon-listesi
      v-if="type == 0 && comp.key == 'UretimRevizyonListesi'"
      :comp="comp"
    />
    <logo-standart-maliyet
      v-if="type == 0 && comp.key == 'LogoStandartMaliyet'"
      :comp="comp"
    />
    <operasyon-tanimlari
      v-if="type == 0 && comp.key == 'OperasyonTanimlari'"
      :comp="comp"
    />
    <tezgah-tanimlari
      v-if="type == 0 && comp.key == 'TezgahTanimlari'"
      :comp="comp"
    />
    <uretim-fisi-kesme
      v-if="type == 0 && comp.key == 'UretimFisiKesme'"
      :comp="comp"
    />
    <sayim-envanter-listesi
      v-if="type == 0 && comp.key == 'SayimEnvanterListesi'"
      :comp="comp"
    />
    <ic-satin-alma-talebi
      v-if="type == 0 && comp.key == 'IcSatinAlmaTalebi'"
      :comp="comp"
    />
    <hammadde-maliyet-tanimi
      v-if="type == 0 && comp.key == 'HammaddeMaliyetTanimi'"
      :comp="comp"
    />
    <periyodik-sayim-mukayese
      v-if="type == 0 && comp.key == 'PeriyodikSayimMukayese'"
      :comp="comp"
    />

    <siparis-sure-takip
      v-if="type == 0 && comp.key == 'SiparisSureTakip'"
      :comp="comp"
    />
    <fiyat-onay v-if="type == 0 && comp.key == 'FiyatOnayla'" :comp="comp" />
    <siparis-sure-takip-raporu
      v-if="type == 0 && comp.key == 'SiparisSureTakipRaporu'"
      :comp="comp"
    />
    <vukuat-tutanak-kayit
      v-if="type == 0 && comp.key == 'VukuatTutanakKayit'"
      :comp="comp"
    />

    <gerceklesen-sevk-raporu
      v-if="type == 0 && comp.key == 'GerceklesenSevkRaporu'"
      :comp="comp"
    />

    <okut-tuket v-if="type == 0 && comp.key == 'OkutTuket'" :comp="comp" />
    <okut-tuket-indirilen-stoklar
      v-if="type == 0 && comp.key == 'OkutTuketIndirilenStoklar'"
      :comp="comp"
    />
    <operasyon-fire-bildirim
      v-if="type == 0 && comp.key == 'OperasyonFireBildirim'"
      :comp="comp"
    />

    <bolme-etiketleme-web
      v-if="type == 0 && comp.key == 'BolmeEtiketlemeWeb'"
      :comp="comp"
    />
    <siparis-uretim-bildirimi
      v-if="type == 0 && comp.key == 'SiparisUretimBildirimi'"
      :comp="comp"
    />

    <depodan-depoya-transfer-web
      v-if="type == 0 && comp.key == 'DepodanDepoyaTransferWeb'"
      :comp="comp"
    />
    <malzeme-talepleri-alaska
      v-if="type == 0 && comp.key == 'MalzemeTalepleriAlaska'"
      :comp="comp"
    />
    <b2b-delist-urun-listesi
      v-if="type == 0 && comp.key == 'B2BDelistUrunListesi'"
      :comp="comp"
    />

    <is-listesi v-if="type == 0 && comp.key == 'IsListesi'" :comp="comp" />

    <stok-20 v-if="type == 0 && comp.key == 'Stok20'" :comp="comp" />
    <proje-takip v-if="type == 0 && comp.key == 'ProjeTakip'" :comp="comp" />

    <istirakler-stok-devir-raporu
      v-if="type == 0 && comp.key == 'IstiraklerStokDevirRaporu'"
      :comp="comp"
    />
    <istirakler-stok-devir-raporu2
      v-if="type == 0 && comp.key == 'IstiraklerStokDevirRaporu2'"
      :comp="comp"
    />

    <istirakler-stok-devir-raporu-parametreleri
      v-if="type == 0 && comp.key == 'IstiraklerStokDevirRaporuParametreleri'"
      :comp="comp"
    />
    <istirakler-ingiltere-stok-satislar
      v-if="type == 0 && comp.key == 'IstiraklerIngiltereStokveSatislari'"
      :comp="comp"
    />
    <istirakler-polonya-stok-satislari
      v-if="type == 0 && comp.key == 'IstiraklerPolonyaStokveSatislari'"
      :comp="comp"
    />
    <ihtiyac-planlama
      v-if="type == 0 && comp.key == 'IhtiyacPlanlama'"
      :comp="comp"
    />

    <uretime-masraf-paylari-dagitimi
      v-if="type == 0 && comp.key == 'UretimeMasrafPaylariDagitimi'"
      :comp="comp"
    />
    <stok-kart-tanimlari
      v-if="type == 0 && comp.key == 'StokKartTanimlari'"
      :comp="comp"
    />

    <malzeme-talebi-olustur2
      v-if="type == 0 && comp.key == 'MalzemeTalebiOlustur2'"
      :comp="comp"
    />

    <kalite-kontrol-plani-tanimlari
      v-if="type == 0 && comp.key == 'KaliteKontrolPlaniTanimlari'"
      :comp="comp"
    />
    <grup-kodu-tanimlari-klasik
      v-if="type == 0 && comp.key == 'GrupKoduTanimlariKlasik'"
      :comp="comp"
    />
    <toplu-stok-kart-tanimlari
      v-if="type == 0 && comp.key == 'TopluStokKartiTanimlari'"
      :comp="comp"
    />
    <musteri-temsilcisi-yonetimi
      v-if="type == 0 && comp.key == 'MusteriTemsilcisiYonetimi'"
      :comp="comp"
    />
    <mps-uretim-bildirimi
      v-if="type == 0 && comp.key == 'MpsUretimBildirimi'"
      :comp="comp"
    />
    <mps-uretim-bildirimi2
      v-if="type == 0 && comp.key == 'MpsUretimBildirimi2'"
      :comp="comp"
    />

    <ithalat-maliyet-hesaplama
      v-if="type == 0 && comp.key == 'IthalatMaliyetHesaplama'"
      :comp="comp"
    />
    <gida-satis-siparisi
      v-if="type == 0 && comp.key == 'GidaSatisSiparisi'"
      :comp="comp"
    />
    <d7k-is-listesi
      v-if="type == 0 && comp.key == 'D7KisListesi'"
      :comp="comp"
    />
    <plastik-maliyet-hesaplama
      v-if="type == 0 && comp.key == 'PlastikMaliyetHesaplama'"
      :comp="comp"
    />
    <ic-satinalma-talebi-listesi
      v-if="type == 0 && comp.key == 'IcSatinalmaSiparisiListesi'"
      :comp="comp"
    />
    <siparis-maliyet-analizi
      v-if="type == 0 && comp.key == 'SiparisMaliyetAnalizi'"
      :comp="comp"
    />

       <siparis-ihtiyac-planlama
      v-if="type == 0 && comp.key == 'SiparisIhtiyacPlanlama'"
      :comp="comp"
    />

    <temsilci-degerlendirme-yonetimi
      v-if="type == 0 && comp.key == 'TemsilciDegerlendirmeYonetimi'"
      :comp="comp"
    />

    <musteri-sikayet-ve-oneri-yonetimi
      v-if="type == 0 && comp.key == 'MusteriSikayetVeOneriYonetimi'"
      :comp="comp"
    />

    <ongoru-listele-olustur
      v-if="type == 0 && comp.key == 'OngoruListeleOlustur'"
      :comp="comp"
    />
    <kombine-satis-siparisi
      v-if="type == 0 && comp.key == 'KombineSatisSiparisi'"
      :comp="comp"
    />
    <scada-bildirim
      v-if="type == 0 && comp.key == 'ScadaBildirim'"
      :comp="comp"
    />
    <kullanici-takip-sistemi
      v-if="type == 0 && comp.key == 'D7KKullaniciTakipSistemi'"
      :comp="comp"
    />
    <musteri-analizi
      v-if="type == 0 && comp.key == 'MusteriAnalizi'"
      :comp="comp"
    />
    <aktarim-kontrol
      v-if="type == 0 && comp.key == 'AktarimKontrol'"
      :comp="comp"
    />
    <scada-rapor v-if="type == 0 && comp.key == 'ScadaRapor'" :comp="comp" />
    <satinalma-fatura-onay
      v-if="type == 0 && comp.key == 'SatinalmaFaturaOnay'"
      :comp="comp"
    />
    <satis-irsaliye-kalite-giris
      v-if="type == 0 && comp.key == 'SatisIrsaliyeKaliteGirisi'"
      :comp="comp"
    />
    <satinalma-kalite-giris
      v-if="type == 0 && comp.key == 'SatinalmaKaliteGirisi'"
      :comp="comp"
    />
    <uretim-kalite-giris
      v-if="type == 0 && comp.key == 'UretimEmriKaliteGirisi'"
      :comp="comp"
    />

    <onay-takip-ekrani
      v-if="type == 0 && comp.key == 'OnayTakipEkrani'"
      :comp="comp"
    />

    <vardiya-kapasiteleri
      v-if="type == 0 && comp.key == 'VardiyaKapasiteleri'"
      :comp="comp"
    />
    <aylara-gore-yillik-tanimlar
      v-if="type == 0 && comp.key == 'AylaraGoreYillikTanimlar'"
      :comp="comp"
    />
    <sevk-emri-2 v-if="type == 0 && comp.key == 'SevkEmri2'" :comp="comp" />
    <olusturulmus-sevk-emri-2
      v-if="type == 0 && comp.key == 'OlusturulmusSevkEmirleri2'"
      :comp="comp"
    />
    <palet-miktar-duzenle
      v-if="type == 0 && comp.key == 'PaletMiktarDuzenle'"
      :comp="comp"
    />
    <scada-aktarim
      v-if="type == 0 && comp.key == 'ScadaAktarim'"
      :comp="comp"
    />
    <satislarin-dibb-tuketimi
      v-if="type == 0 && comp.key == 'SatislarinDIBBTuketimi'"
      :comp="comp"
    />
    <uts-1 v-if="type == 0 && comp.key == 'Uts1'" :comp="comp" />

    <uts-2 v-if="type == 0 && comp.key == 'Uts2'" :comp="comp" />
    <adresleme-web
      v-if="type == 0 && comp.key == 'AdreslemeWeb'"
      :comp="comp"
    />

    <uts-3 v-if="type == 0 && comp.key == 'Uts3'" :comp="comp" />
    <montaj-urt-sis
      v-if="type == 0 && comp.key == 'MontajUretimSistemi'"
      :comp="comp"
    />

    <fazla-tuketim-kontrol
      v-if="type == 0 && comp.key == 'FazlaTuketimKontrol'"
      :comp="comp"
    />
    <satinalma-teklif
      v-if="type == 0 && comp.key == 'SatinalmaTeklif'"
      :comp="comp"
    />
    <satinalma-teklif-listesi
      v-if="type == 0 && comp.key == 'SatinalmaTeklifListesi'"
      :comp="comp"
    />
    <piyasa-arastirma-onay
      v-if="type == 0 && comp.key == 'PiyasaArastirmaOnayFormu'"
      :comp="comp"
    />
    <stok-raporu-pivot
      v-if="type == 0 && comp.key == 'StokRaporuPivot'"
      :comp="comp"
    />
    <vakum-is-emri
      v-if="type == 0 && comp.key == 'VakumIsEmriOlusturma'"
      :comp="comp"
    />
    <cari-hesap-fisi
      v-if="type == 0 && comp.key == 'CariHesapFisi'"
      :comp="comp"
    />
    <bolme-etiketleme-uts
      v-if="type == 0 && comp.key == 'BolmeEtiketlemeUts'"
      :comp="comp"
    />
    <proje-tanimlari
      v-if="type == 0 && comp.key == 'ProjeTanimlari'"
      :comp="comp"
    />
    <paketleme-etiket-sistemi
      v-if="type == 0 && comp.key == 'PaketlemeEtiketSistemi'"
      :comp="comp"
    />

    <tezgah-planlama
      v-if="type == 0 && comp.key == 'TezgahPlanlama'"
      :comp="comp"
    />
    <is-emri-olusturma
      v-if="type == 0 && comp.key == 'IsEmriOlusturma'"
      :comp="comp"
    />

    <satistan-iade
      v-if="type == 0 && comp.key == 'SatistanIade'"
      :comp="comp"
    />
    <siparis-bul v-if="type == 0 && comp.key == 'SiparisBul'" :comp="comp" />

    <!-- local admin sayfaları  -->
    <kullanici-tanimlari
      v-if="type == 0 && comp.key == 'KullaniciTanimlari'"
      :comp="comp"
    />
    <yetki-tanimlari
      v-if="type == 0 && comp.key == 'YetkiTanimlari'"
      :comp="comp"
    />
    <stok-devir-hizi
      v-if="type == 0 && comp.key == 'StokDevirHizi'"
      :comp="comp"
    />
    <kapasite-raporu
      v-if="type == 0 && comp.key == 'KapasiteRaporu'"
      :comp="comp"
    />
    
    <web-satis-siparisleri
      v-if="type == 0 && comp.key == 'WebSatisSiparisleri'"
      :comp="comp"
    />
    <kalite-raporlari
      v-if="type == 0 && comp.key == 'KaliteRaporlari'"
      :comp="comp"
    />
    <cari-siparis-raporu
      v-if="type == 0 && comp.key == 'CariSiparisRaporu'"
      :comp="comp"
    />
    <sayim-giris-web
      v-if="type == 0 && comp.key == 'SayimGirisWeb'"
      :comp="comp"
    />
    <kullanici-sirket-tanimlari
      v-if="type == 0 && comp.key == 'KullaniciSirketTanimlari'"
      :comp="comp"
    />
    <web-satis-siparis-onay
      v-if="type == 0 && comp.key == 'WebSatisSiparisOnay'"
      :comp="comp"
    />
    <cari-hesap-extresi
      v-if="type == 0 && comp.key == 'CariHesapExtresi'"
      :comp="comp"
    />

    <web-satistan-iade-onay
      v-if="type == 0 && comp.key == 'WebSatistanIadeOnay'"
      :comp="comp"
    />
 
    <!-- B2B Sayfaları  -->
    <b2b-kullanici-duzenle
      v-if="type == 0 && comp.key == 'B2BKullanicilar'"
      :comp="comp"
    />
    <b2b-urunler v-if="type == 0 && comp.key == 'urunler'" :comp="comp" />
    <b2b-siparislerim
      v-if="type == 0 && comp.key == 'siparislerim'"
      :comp="comp"
    />

    <b2b-teklif-topla
      v-if="type == 0 && comp.key == 'tekliftopla'"
      :comp="comp"
    />
    <b2b-cari-hesap v-if="type == 0 && comp.key == 'cariHesap'" :comp="comp" />
    <crm-added
      v-if="type == 0 && comp.key == 'AddSalesActivity'"
      :comp="comp"
    />
  </div>
</template>

<script> 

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
    "okut-tuket": () =>
      import(/*webpackChunkName:"OkutTuket"*/ "../cusomview/OkutTuket.vue"),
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
      import(/*webpackChunkName:"SpecialCreate"*/ "../cusomview/specialWorkAdd"),
    "special-worklist": () =>
      import(/*webpackChunkName:"SpecialGetWorkFull"*/ "../cusomview/specialWorkList"),
    "stok-hareketleriRaporu": () =>
      import(/*webpackChunkName:"StokHareketleriRaporu"*/ "../cusomview/StokHareketleriRaporu"),
    "counting-add": () =>
      import(/*webpackChunkName:"CountingAdd"*/ "../cusomview/countingAdd"),
    "dinamic-apex-chart": () =>
      import(/*webpackChunkName:"DinamicApexChart"*/ "./dinamicApexPieChart"),
    "dinamic-apex-column-chart": () =>
      import(/*webpackChunkName:"DinamicApexColumnChart"*/ "./dinamicApexColumnChart"),
    "bench-identification": () =>
      import(/*webpackChunkName:"BenchIdentification"*/ "../cusomview/benchIdentification"),
    "check-point": () =>
      import(/*webpackChunkName:"GetCheckPoints"*/ "../cusomview/checkPoint"),
    "production-control": () =>
      import(/*webpackChunkName:"GetQuestions"*/ "../cusomview/createQuestions"),
    "unsuitability-list": () =>
      import(/*webpackChunkName:"UnsuitabilityList"*/ "../cusomview/unsuitability"),
    "add-unsuitability": () =>
      import(/*webpackChunkName:"CreateUnsuitability"*/ "../cusomview/addUnsuitability"),
    "add-iadeuygunsuzluk": () =>
      import(/*webpackChunkName:"CreateIadeUygunsuzluk"*/ "../cusomview/iadeUygunsuzlukEkle.vue"),
    "iadeUygunsuzluklari-List": () =>
      import(/*webpackChunkName:"IadeUygunsuzluklariList"*/ "../cusomview/iadeUygunsuzlukList.vue"),
    "tex-cariKartTanimlari": () =>
      import(/*webpackChunkName:"TexCariKartTanimlari"*/ "../cusomview/texCariKartTanimlari"),
    "tex-stokKartTanimlariEkstrafor": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariEkstrafor"*/ "../cusomview/texStokKartTanimlari"),
    "tex-stokKartTanimlariEkstraforUBOM": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariEkstraforUBOM"*/ "../cusomview/texUrunAgaciTanimlari"),
    "tex-stokKartTanimlariEkstraforPBOM": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariEkstraforPBOM"*/ "../cusomview/texUrunAgaciTanimlari"),
    "tex-stokKartTanimlariIplik": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariIplik"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariCozgu": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariCozgu"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariBoyaKimyasal": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariBoyaKimyasal"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariApretan": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariApretan"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariYardimciMalzeme": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariYardimciMalzeme"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariSacak": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariSacak"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartTanimlariKordon": () =>
      import(/*webpackChunkName:"TexStokKartTanimlariKordon"*/ "../cusomview/texStokKartlari"),
    "tex-stokKartlariUrunAgaciCozgu": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciCozgu"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciApretan": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciApretan"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciEkstratorUretim": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciEkstratorUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciEkstratorPaketleme": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciEkstratorPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciSacakUretim": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciSacakUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciSacakPaketleme": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciSacakPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciKordonUretim": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciKordonUretim"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-stokKartlariUrunAgaciKordonPaketleme": () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaciKordonPaketleme"*/ "../cusomview/texStokKartlariUrunAgaclari"),
    "tex-satisSiparisi": () =>
      import(/*webpackChunkName:"TexSatisSiparisi"*/ "../cusomview/texSatisSiparisi.vue"),
    "tex-satisSiparisListesi": () =>
      import(/*webpackChunkName:"TexSatisSiparisListesi"*/ "../cusomview/texSatisSiparisListesi.vue"),
    "satis-akibetRaporu01": () =>
      import(/*webpackChunkName:"SatisAkibetRaporu01"*/ "../cusomview/satisAkibetRaporu01.vue"),
    "tex-satinAlmaSiparisi": () =>
      import(/*webpackChunkName:"TexSatinAlmaSiparisi"*/ "../cusomview/texSatinalmaSiparisi.vue"),
    "tex-satinAlmaSiparisListesi": () =>
      import(/*webpackChunkName:"TexSatinAlmaSiparisListesi"*/ "../cusomview/texSatinalmaSiparisListesi.vue"),

    "uretim-fisiGirisi": () =>
      import(/*webpackChunkName:"UretimFisiGirisi"*/ "../cusomview/UretimFisiGirisi"),
    "texuretim-fisiGirisi": () =>
      import(/*webpackChunkName:"TexUretimFisiGirisi"*/ "../cusomview/texUretimFisiGirisi"),
    "uretim-fisiSiparisSecimEkrani": () =>
      import(/*webpackChunkName:"UretimFisiSiparisSecimEkrani"*/ "../cusomview/UretimFisiSiparisSecimEkrani"),
    "uretim-fisiListele": () =>
      import(/*webpackChunkName:"UretimFisiListele"*/ "../cusomview/UretimFisiListele"),
    "sevk-irsaliyesi": () =>
      import(/*webpackChunkName:"SevkIrsaliyesi"*/ "../cusomview/SevkIrsaliyesi"),
    "sevk-irsaliyesiSiparisSecimEkrani": () =>
      import(/*webpackChunkName:"SevkIrsaliyesiSiparisSecimEkrani"*/ "../cusomview/SevkIrsaliyesiSiparisSecimEkrani"),
    "sevk-irsaliyesiListele": () =>
      import(/*webpackChunkName:"SevkIrsaliyesiListele"*/ "../cusomview/SevkIrsaliyesiListele"),
    "satinalma-irsaliyesi": () =>
      import(/*webpackChunkName:"SatinalmaIrsaliyesi"*/ "../cusomview/SatinalmaIrsaliyesi"),
    "satinalma-irsaliyesiSiparisSecimEkrani": () =>
      import(/*webpackChunkName:"SatinalmaIrsaliyesiSiparisSecimEkrani"*/ "../cusomview/SatinalmaIrsaliyesiSiparisSecimEkrani"),
    "satinalma-irsaliyesiEvrakAktarim": () =>
      import(/*webpackChunkName:"SatinalmaIrsaliyesiEvrakAktarim"*/ "../cusomview/SatinalmaIrsaliyesiEvrakAktarim"),
    "satinalma-irsaliyesiListele": () =>
      import(/*webpackChunkName:"SatinalmaIrsaliyesiListele"*/ "../cusomview/SatinalmaIrsaliyesiListele"),
    "stok-acilisFisi": () =>
      import(/*webpackChunkName:"StokAcilisFisi"*/ "../cusomview/StokAcilisFisi"),
    "stok-durumRaporu": () =>
      import(/*webpackChunkName:"StokDurumRaporu"*/ "../cusomview/StokDurumRaporu"),
    "stok-girisFisi": () =>
      import(/*webpackChunkName:"StokGirisFisi"*/ "../cusomview/StokGirisFisi"),
    "stok-cikisFisi": () =>
      import(/*webpackChunkName:"StokCikisFisi"*/ "../cusomview/StokCikisFisi"),
    "malzeme-talep-fisleri": () =>
      import(/*webpackChunkName:"MalzemeTalepFisleri"*/ "../cusomview/malzemeTalepFisleri"),
    "malzeme-talep-fisleri-detaylari": () =>
      import(/*webpackChunkName:"MalzemeTalepFisleriDetaylari"*/ "../cusomview/malzemeTalepFisleriDetaylari.vue"),
    "satinalma-iadeIrsaliyesi": () =>
      import(/*webpackChunkName:"SatinalmaIadeIrsaliyesi"*/ "../cusomview/SatinalmaIadeIrsaliyesi"),
    "satis-iadeIrsaliyesi": () =>
      import(/*webpackChunkName:"SatisIadeIrsaliyesi"*/ "../cusomview/SatisIadeIrsaliyesi"),
    "sistem-OnGorulenGiderler": () =>
      import(/*webpackChunkName:"OnGorulenGiderler"*/ "../cusomview/OnGorulenGiderler"),
    "onay-SatinalmaSiparisiOnay": () =>
      import(/*webpackChunkName:"SatinalmaSiparisiOnay"*/ "../cusomview/SatinalmaSiparisiOnay"),
    "satis-FoSatisTeklif": () =>
      import(/*webpackChunkName:"FoSatisTeklif"*/ "../cusomview/FoSatisTeklif"),

    "satis-ProformaInvoice": () =>
      import(/*webpackChunkName:"ProformaInvoice"*/ "../cusomview/ProformaInvoice"),
    "satis-ProformaInvoiceList": () =>
      import(/*webpackChunkName:"ProformaInvoiceList"*/ "../cusomview/ProformaInvoiceList"),
    "satis-ProformaCreate": () =>
      import(/*webpackChunkName:"ProformaCreate"*/ "../cusomview/ProformaCreate"),
    "satis-ProformaCreated": () =>
      import(/*webpackChunkName:"ProformaCreated"*/ "../cusomview/ProformaCreated"),
    "sabit-GrupKoduTanimlari": () =>
      import(/*webpackChunkName:"GrupKoduTanimlari"*/ "../cusomview/GrupKoduTanimlari"),
    "sabit-USSStokDevirRaporuParametreleri": () =>
      import(/*webpackChunkName:"USSStokDevirRaporuParametreleri"*/ "../cusomview/USSStokDevirRaporuParametreleri"),
    "sabit-ProformaMailTanimlari": () =>
      import(/*webpackChunkName:"ProformaMailTanimlari"*/ "../cusomview/ProformaMailTanimlari"),
    "sabit-OyuncakStokTablosuTanimlari": () =>
      import(/*webpackChunkName:"OyuncakStokTablosuTanimlari"*/ "../cusomview/oyuncakStokTablosuTanimlari"),
    "ucantay-SisnetSistemStokDevirRaporu": () =>
      import(/*webpackChunkName:"UcantaySisnetSistemStokDevirRaporu"*/ "../cusomview/UcantaySisnetSistemStokDevirRaporu"),
    "ucantay-SistemPazarlamaSatislari": () =>
      import(/*webpackChunkName:"SistemPazarlamaSatislari"*/ "../cusomview/SistemPazarlamaSatislari"),
    "ucantay-SisnetBayiStoklari": () =>
      import(/*webpackChunkName:"SisnetBayiStoklari"*/ "../cusomview/SisnetBayiStoklari"),
    "ucantay-SisnetSatislari": () =>
      import(/*webpackChunkName:"SisnetSatislari"*/ "../cusomview/SisnetSatislari"),

    "rapor-sevkiyatRaporuTemel": () =>
      import(/*webpackChunkName:"SevkiyatRaporuTemel"*/ "../cusomview/raporSevkiyatRaporuTemel"),
    "rapor-sevkiyatRaporuMusteri": () =>
      import(/*webpackChunkName:"SevkiyatRaporuMusteri"*/ "../cusomview/raporSevkiyatRaporuMusteri"),
    "rapor-sevkiyatRaporuUrun": () =>
      import(/*webpackChunkName:"SevkiyatRaporuUrun"*/ "../cusomview/raporSevkiyatRaporuUrun"),
    "rapor-sevkiyatRaporuTemsilci": () =>
      import(/*webpackChunkName:"SevkiyatRaporuTemsilci"*/ "../cusomview/raporSevkiyatRaporuTemsilci"),
    magazaSatis: () =>
      import(/*webpackChunkName:"MagazaSatis"*/ "../cusomview/magazaSatis"),
    "magaza-GecmisSiparisler": () =>
      import(/*webpackChunkName:"MagazaGecmisSiparisler"*/ "../cusomview/magazaGecmisSiparisler"),
    "section-view": () =>
      import(/*webpackChunkName:"Section17View"*/ "../cusomview/section17View"),
    TexStokKartlariUrunAgaclari: () =>
      import(/*webpackChunkName:"TexStokKartlariUrunAgaclari"*/ "../cusomview/texStokKartlariUrunAgaclari.vue"),
    FazlaTuketimKontrol: () =>
      import(/*webpackChunkName:"FazlaTuketimKontrol"*/ "../cusomview/FazlaTuketimKontrol.vue"),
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
</style>
