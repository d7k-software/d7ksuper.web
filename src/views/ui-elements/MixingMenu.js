var emitter = require("tiny-emitter/instance");
export default {
    props: ["url", "comp"],

    methods: {
        onContextMenuPreparing(e) {
            if (e.row.rowType === "data" && e.column.dataField === "KOD") {
                // araya çizgi vermek için beginGroup: true, kullanırım
                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];

            }
            if (e.row.rowType === "data" && e.column.dataField === "R_KAYNAKKODU") {
                e.row.data.KOD = e.row.data.R_KAYNAKKODU.trim();
                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];
            }
            if (e.row.rowType === "data" && e.column.dataField === "BOMREC_KAYNAKCODE") {
                e.row.data.KOD = e.row.data.BOMREC_KAYNAKCODE.trim();
                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];
            }
            if (e.row.rowType === "data" && e.column.dataField === "VARCODE") {

                e.items = [
                    {
                        text: "Grup Kodunu Düzenle",
                        onItemClick: () => this.grupKodları(e.row.data)
                    }
                ];
            }
            if (e.row.rowType === "data" && e.column.dataField === "VERIFIKASYONTEXT3") {

                e.items = [
                    {
                        text: "Sayfaya Git",
                        onItemClick: () => this.grupKodlariSayfasi(e.row.data)
                    }
                ];
            }
            if (e.row.rowType === "data" && e.column.dataField === "SKOD") {
                // araya çizgi vermek için beginGroup: true, kullanırım

                e.row.data.KOD = e.row.data.SKOD;

                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];

            }
            if (e.row.rowType === "data" && e.column.dataField === "MAMULKOD") {
                // araya çizgi vermek için beginGroup: true, kullanırım

                e.row.data.KOD = e.row.data.MAMULKOD;

                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];
            }
            if (e.row.rowType === "data" && e.column.dataField === "MAMULCODE") {
                // araya çizgi vermek için beginGroup: true, kullanırım

                e.row.data.KOD = e.row.data.MAMULCODE;

                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyala(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Depo Mevcutları",
                        onItemClick: () => this.depoAc(e.row.data)
                    },
                    {

                        text: "Depo Mevcutları (Detaylı)",
                        onItemClick: () => this.stokDetayAc(e.row.data)
                    },
                    {

                        text: "Stok Hareket Detayı",
                        onItemClick: () => this.stokHareketDetayı(e.row.data)
                    },
                    {

                        text: "Alış Hareketleri",
                        onItemClick: () => this.alisHareketleri(e.row.data)
                    }, {

                        text: "Satış Hareketleri",
                        onItemClick: () => this.satisHareketleri(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "Ürün Ağacına Git",
                        onItemClick: () => this.urunAgacinaGit(e.row.data)
                    },
                    {

                        text: "Stok Kart Tanımı",
                        onItemClick: () => this.stokKartinaGit(e.row.data)
                    }
                ];

            }
            if (e.row.rowType === "data" && e.column.dataField === "EVRAKNO") {
                // araya çizgi vermek için beginGroup: true, kullanırım


                e.items = [
                    {

                        text: "Kopyala",
                        onItemClick: () => this.kopyalaEvrakNo(e.row.data)
                    },
                    {
                        beginGroup: true,
                        text: "İlgili Belgeyi/Fişi Göster",
                        onItemClick: () => this.ilgiliBelgeyiGoster(e.row.data)
                    },

                ];

            }
        },
        ilgiliBelgeyiGoster(rowData) {
            if (rowData.COMPKEY == undefined) {
                this.$vs.notify({
                    title: "Uyarı..!",
                    text: "Bu evrak tipi tanımlı değil..! D7K yöneticiniz ile görüşün..",
                    color: "warning",
                    position: "top-center"
                });
                return;
            } else if (rowData.COMPKEY != "") {
                try {
                    emitter.emit("EvragiYukleSTOK46", rowData.EVRAKNO);
                    emitter.emit("SayfaDegis", 0);
                } catch (error) {
                    console.error("Emitter çalıştırılamadı:", error);
                    window.open(`/Modules/${rowData.COMPKEY}?EVRAKNO=${rowData.EVRAKNO}`, '_blank');
                }
            } else {
                this.$vs.notify({
                    title: "Uyarı..!",
                    text: "Bu evrak tipi tanımlı değil..! D7K yöneticiniz ile görüşün..",
                    color: "warning",
                    position: "top-center"
                });
            }

            console.log(rowData);
        },
        satisHareketleri(rowData) {
            // DİNLEYİCİ BULUNDUĞUMUZ SAYFA SATIRDAKI DATA
            emitter.emit("KodSatisHareketleriGetir", this.comp.key, rowData);
            //BUDA EKRANA GÖRÜNÜR OLMASI İÇİN
            emitter.emit("SatisHareketleriDetayAc", true);
        },
        alisHareketleri(rowData) {
            // DİNLEYİCİ BULUNDUĞUMUZ SAYFA SATIRDAKI DATA
            emitter.emit("KodAlisHareketleriGetir", this.comp.key, rowData);
            //BUDA EKRANA GÖRÜNÜR OLMASI İÇİN
            emitter.emit("AlisHareketleriDetayAc", true);
        },
        depoAc(rowData) {
            // DİNLEYİCİ BULUNDUĞUMUZ SAYFA SATIRDAKI DATA
            emitter.emit("StokDetaySatirDoldur", this.comp.key, rowData);
            //BUDA EKRANA GÖRÜNÜR OLMASI İÇİN
            emitter.emit("StokDetayAc", true);
        },
        stokDetayAc(rowData) {
            //              DİNLEYİCİ          BULUNDUĞUMUZ SAYFA     SATIRDAKI DATA
            emitter.emit("StokDetaySatirDoldur", this.comp.key, rowData);
            //BUDA EKRANA GÖRÜNÜR OLMASI İÇİN
            emitter.emit("DepoMevcutlariDetayli", true);
        },
        stokHareketDetayı(rowData) {
            //              DİNLEYİCİ          BULUNDUĞUMUZ SAYFA     SATIRDAKI DATA
            emitter.emit("StokDetaySatirDoldur", this.comp.key, rowData);
            //BUDA EKRANA GÖRÜNÜR OLMASI İÇİN
            emitter.emit("StokHareketDetayı", true);
        },
        urunAgacinaGit(rowData) {
            //DİNLEYİCİ BULUNDUĞUMUZ SAYFA SATIRDAKI DATA
            emitter.emit("StokDetaySatirDoldur", this.comp.key, rowData);
            window.open(`/Modules/UrunAgaciTanimlari?EVRAKNO=${rowData.KOD}`, '_blank');

        },
        stokKartinaGit(rowData) {
            //DİNLEYİCİ BULUNDUĞUMUZ SAYFA SATIRDAKI DATA
            emitter.emit("UrunAgaciniGosterDuzenle", this.comp.key, rowData);
            emitter.emit("StokKartiAc", true);
        },
        grupKodları(rowData) {
            emitter.emit("GrupKodlariDuzenle", "QVALSC");
        },
        grupKodlariSayfasi(rowData) {
            //Sayfa degistirme yontemi
            var lokasyon = window.location;
            lokasyon.href = lokasyon.href.replace(lokasyon.pathname, "/Modules/GrupKoduTanimlariKlasik");
        },
        kopyala(rowData) {
            if (rowData.KOD != null || rowData.KOD != undefined) {
                navigator.clipboard.writeText(rowData.KOD);
                this.$vs.notify({
                    title: "Kopyalama Başarılı..",
                    text: "Kopyalanan Değer: " + rowData.KOD,
                    color: "success",
                    position: "bottom-left"
                });
            } else if (rowData.STOKKODU != null || rowData.STOKKODU != undefined) {
                navigator.clipboard.writeText(rowData.STOKKODU);
                this.$vs.notify({
                    title: "Kopyalama Başarılı..",
                    text: "Kopyalanan Değer: " + rowData.STOKKODU,
                    color: "success",
                    position: "bottom-left"
                });
            } else if (rowData.STOK_KODU != null || rowData.STOK_KODU != undefined) {
                navigator.clipboard.writeText(rowData.STOK_KODU);
                this.$vs.notify({
                    title: "Kopyalama Başarılı..",
                    text: "Kopyalanan Değer: " + rowData.STOK_KODU,
                    color: "success",
                    position: "bottom-left"
                });
            }


        },
        kopyalaEvrakNo(rowData) {
            if (rowData.EVRAKNO != null || rowData.EVRAKNO != undefined) {
                navigator.clipboard.writeText(rowData.EVRAKNO);
                this.$vs.notify({
                    title: "Kopyalama Başarılı..",
                    text: "Kopyalanan Değer: " + rowData.EVRAKNO,
                    color: "success",
                    position: "bottom-left"
                });
            }
        }

    }
};