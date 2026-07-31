<template>
  <div id="uretim-fisi-takip-page">
    <div class="vx-row" style="align-items: flex-end">
      <div class="vx-col w-full sm:w-1/2 lg:w-2/12">
        <label class="tarih-label">Başlangıç Tarihi</label>
        <DxDateBox
          v-model="baslangicTarih"
          type="date"
          display-format="dd/MM/yyyy"
          :show-clear-button="false"
          width="100%"
        />
      </div>
      <div class="vx-col w-full sm:w-1/2 lg:w-2/12">
        <label class="tarih-label">Bitiş Tarihi</label>
        <DxDateBox
          v-model="bitisTarih"
          type="date"
          display-format="dd/MM/yyyy"
          :show-clear-button="false"
          width="100%"
        />
      </div>
      <div class="vx-col w-full lg:w-2/12"></div>
      <div
        class="vx-col w-full lg:w-4/12"
        style="
          margin-top: 10px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        "
      >
        <vs-radio color="danger" v-model="grupFiltre" vs-value="Hatali"
          >Hatalı</vs-radio
        >
        <vs-radio color="success" v-model="grupFiltre" vs-value="Dogru"
          >Doğru</vs-radio
        >
        <vs-radio color="warning" v-model="grupFiltre" vs-value="FisNoBos"
          >Fiş No Boş</vs-radio
        >
        <vs-radio color="dark" v-model="grupFiltre" vs-value="PolnrefBos"
          >POLNREF Boş</vs-radio
        >
        <vs-radio color="primary" v-model="grupFiltre" vs-value="Tumu"
          >Tümü</vs-radio
        >
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button class="w-full" @click="listele()">Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px">
      <div class="vx-col w-full">
        <DxDataGrid
          :data-source="dataSource"
          height="75vh"
          :word-wrap-enabled="true"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :allow-column-reordering="true"
          :allow-column-resizing="true"
          :column-auto-width="true"
          :remote-operations="false"
          column-resizing-mode="widget"
          :column-min-width="50"
        >
          <DxPaging :enabled="true" :page-size="50" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="pageSizes"
            :show-info="true"
          />
          <DxColumnFixing :enabled="true" />
          <DxColumnChooser :enabled="true" />
          <DxGroupPanel :visible="true" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxFilterPanel :visible="true" />
          <DxGrouping :auto-expand-all="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxColumn
            data-field="Grup"
            caption="Grup"
            :allow-editing="false"
            :group-index="0"
            sort-order="asc"
            group-cell-template="groupCellTemplate"
          />
          <template #groupCellTemplate="{ data }">
            <div class="vx-row" style="align-items: center">
              <div class="vx-col">
                Grup: {{ data.value }}
                <span
                  v-if="grupDurumText(data.value)"
                  :style="{
                    marginLeft: '8px',
                    color:
                      grupDurumText(data.value) === 'Hatalı'
                        ? '#ea5455'
                        : '#28c76f',
                    fontWeight: '600',
                  }"
                >
                  ({{ grupDurumText(data.value) }})
                </span>
              </div>
              <div class="vx-col w-full lg:w-1/12">
                <vs-button
                  color="primary"
                  class="w-full"
                  style="float: right !important; padding: 3px"
                  @click="grupIslem(data)"
                >
                  Görüntüle
                </vs-button>
              </div>
            </div>
          </template>
          <DxColumn
            data-field="GrupDurum"
            caption="Durum"
            :allow-editing="false"
            :width="90"
          />
          <DxColumn
            data-field="FisTipi"
            caption="Fiş Tipi"
            :allow-editing="false"
          />
          <DxColumn
            data-field="Tarih"
            caption="Tarih"
            data-type="date"
            :allow-editing="false"
            sort-order="desc"
          />
          <DxColumn
            data-field="FisNo"
            caption="Fiş No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="URETIMEMRI"
            caption="Üretim Emri"
            :allow-editing="false"
          />
          <DxColumn
            data-field="ISEMRI"
            caption="İş Emri"
            :allow-editing="false"
          />
          <DxColumn
            data-field="URETIMDOCNO"
            caption="Üretim Doc No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SARFDOCNO"
            caption="Sarf Doc No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="FisRef"
            caption="Fiş Ref"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="DOCTRACKINGNR"
            caption="Doc Tracking No"
            :allow-editing="false"
          />
          <DxColumn
            data-field="LOGICALREF"
            caption="Logical Ref"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SOURCEWSREF"
            caption="Source WS Ref"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="SOURCEPOLNREF"
            caption="Source Poln Ref"
            data-type="number"
            :allow-editing="false"
          />
          <DxColumn
            data-field="Ambar"
            caption="Ambar"
            data-type="number"
            :allow-editing="false"
          />
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      class="holamundo"
      :title="'Grup: ' + (seciliGrup || '')"
      :active.sync="grupPopup"
    >
      <div v-if="seciliGrupBilgi" class="vx-row" style="margin-bottom: 12px">
        <div class="vx-col w-full lg:w-3/12">
          <b>Üretim Doc No:</b> {{ seciliGrupBilgi.URETIMDOCNO || "-" }}
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <b>Sarf Doc No:</b> {{ seciliGrupBilgi.SARFDOCNO || "-" }}
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <b>Üretim Emri:</b> {{ seciliGrupBilgi.URETIMEMRI || "-" }}
        </div>
        <div class="vx-col w-full lg:w-3/12">
          <b>İş Emri:</b> {{ seciliGrupBilgi.ISEMRI || "-" }}
        </div>
      </div>

      <h4 style="margin: 8px 0">Logodan gelen</h4>
      <DxDataGrid
        :data-source="logoGelenSatirlar"
        height="20vh"
        :word-wrap-enabled="true"
        :show-borders="true"
        :show-row-lines="true"
        :row-alternation-enabled="true"
        :column-auto-width="true"
        :remote-operations="false"
        style="margin-bottom: 12px"
      >
        <DxColumn
          data-field="LOGICALREF"
          caption="Logical Ref"
          data-type="number"
        />
        <DxColumn
          data-field="SOURCEWSREF"
          caption="Source WS Ref"
          data-type="number"
        />
        <DxColumn
          data-field="SOURCEPOLNREF"
          caption="Source Poln Ref"
          data-type="number"
        />
        <DxColumn data-field="FICHENO" caption="Fiche No" />
        <DxColumn data-field="PORDERFICHENO" caption="POrder Fiche No" />
      </DxDataGrid>

      <h4 style="margin: 8px 0">Grup fişleri</h4>
      <DxDataGrid
        :data-source="grupPopupSatirlar"
        height="35vh"
        :word-wrap-enabled="true"
        :show-borders="true"
        :show-row-lines="true"
        :row-alternation-enabled="true"
        :column-auto-width="true"
        :remote-operations="false"
      >
        <DxColumn data-field="FisTipi" caption="Fiş Tipi" />
        <DxColumn data-field="Tarih" caption="Tarih" data-type="date" />
        <DxColumn data-field="FisNo" caption="Fiş No" />
        <DxColumn data-field="DOCTRACKINGNR" caption="Doc Tracking No" />
        <DxColumn data-field="FisRef" caption="Fiş Ref" data-type="number" />
        <DxColumn
          data-field="LOGICALREF"
          caption="Logical Ref"
          data-type="number"
        />
        <DxColumn
          data-field="SOURCEWSREF"
          caption="Source WS Ref"
          data-type="number"
        />
        <DxColumn
          data-field="SOURCEPOLNREF"
          caption="Source Poln Ref"
          data-type="number"
        />
        <DxColumn data-field="Ambar" caption="Ambar" data-type="number" />
      </DxDataGrid>

      <div class="vx-row" style="margin-top: 12px">
        <div class="vx-col w-full lg:w-3/12" style="margin-left: auto">
          <vs-button
            class="w-full"
            color="success"
            :disabled="guncelleLoading"
            @click="guncelleOnay()"
          >
            Güncelle
          </vs-button>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxExport,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxColumnFixing,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxPaging,
} from "devextreme-vue/data-grid";
import DxDateBox from "devextreme-vue/date-box";
import DataSource from "devextreme/data/data_source";
import ArrayStore from "devextreme/data/array_store";
import moment from "moment";

function ayBaslangicBitis() {
  const now = new Date();
  return {
    baslangic: new Date(now.getFullYear(), now.getMonth(), 1),
    bitis: new Date(now.getFullYear(), now.getMonth() + 1, 0),
  };
}

export default {
  name: "UretimFisiTakip",
  props: ["url", "comp"],
  components: {
    DxDataGrid,
    DxColumn,
    DxExport,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxColumnFixing,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxDateBox,
  },
  data() {
    const ay = ayBaslangicBitis();
    return {
      pageSizes: [50, 100, 200, 500],
      baslangicTarih: ay.baslangic,
      bitisTarih: ay.bitis,
      tumSatirlar: [],
      grupFiltre: "Hatali",
      grupPopup: false,
      seciliGrup: "",
      seciliGrupBilgi: null,
      grupPopupSatirlar: [],
      logoGelenSatirlar: [],
      guncelleLoading: false,
      dataSource: new DataSource({
        store: new ArrayStore({
          data: [],
          key: "LOGICALREF",
        }),
      }),
    };
  },
  watch: {
    grupFiltre() {
      this.filtreUygula();
    },
  },
  mounted() {
    this.listele();
  },
  methods: {
    formatSqlTarih(deger) {
      return moment(deger).format("YYYY-MM-DD");
    },
    emptyDataSource() {
      return new DataSource({
        store: new ArrayStore({
          data: [],
          key: "LOGICALREF",
        }),
      });
    },
    setDataSource(satirlar) {
      this.dataSource = new DataSource({
        store: new ArrayStore({
          data: satirlar || [],
          key: "LOGICALREF",
        }),
      });
    },
    grupDurumlariniHesapla(satirlar) {
      const refsByGrup = {};
      (satirlar || []).forEach((row) => {
        const grup = String(row.Grup || "");
        if (!refsByGrup[grup]) refsByGrup[grup] = new Set();
        refsByGrup[grup].add(
          row.FisRef == null || row.FisRef === ""
            ? "__BOS__"
            : String(row.FisRef)
        );
      });

      return (satirlar || []).map((row) => {
        const refs = refsByGrup[String(row.Grup || "")] || new Set();
        const hatali = refs.size > 1;
        return {
          ...row,
          GrupDurum: hatali ? "Hatalı" : "Doğru",
          GrupHatali: hatali,
        };
      });
    },
    isBosRef(deger) {
      if (deger == null) return true;
      const s = String(deger).trim();
      return s === "" || s === "0";
    },
    filtreUygula() {
      let satirlar = this.tumSatirlar || [];
      if (this.grupFiltre === "Hatali") {
        satirlar = satirlar.filter((r) => r.GrupHatali);
      } else if (this.grupFiltre === "Dogru") {
        satirlar = satirlar.filter((r) => !r.GrupHatali);
      } else if (this.grupFiltre === "FisNoBos") {
        const fisNoBosGruplar = new Set(
          satirlar
            .filter((r) => r.FisNo == null || String(r.FisNo).trim() === "")
            .map((r) => String(r.Grup))
        );
        satirlar = satirlar.filter((r) => fisNoBosGruplar.has(String(r.Grup)));
      } else if (this.grupFiltre === "PolnrefBos") {
        const polnrefBosGruplar = new Set(
          satirlar
            .filter(
              (r) =>
                this.isBosRef(r.SOURCEWSREF) || this.isBosRef(r.SOURCEPOLNREF)
            )
            .map((r) => String(r.Grup))
        );
        satirlar = satirlar.filter((r) =>
          polnrefBosGruplar.has(String(r.Grup))
        );
      }
      this.setDataSource(satirlar);
    },
    grupDurumText(grup) {
      const satir = (this.tumSatirlar || []).find(
        (r) => String(r.Grup) === String(grup)
      );
      return satir ? satir.GrupDurum : "";
    },
    isUretim(fisTipi) {
      return String(fisTipi || "")
        .trim()
        .toLocaleUpperCase("tr-TR")
        .includes("ÜRETİM");
    },
    async grupIslem(groupData) {
      const grup = groupData && groupData.value;
      const items = this.tumSatirlar.filter(
        (r) => String(r.Grup) === String(grup)
      );
      const ilk = items[0] || {};
      this.seciliGrup = grup;
      this.seciliGrupBilgi = {
        URETIMDOCNO: ilk.URETIMDOCNO || "",
        SARFDOCNO: ilk.SARFDOCNO || "",
        URETIMEMRI: ilk.URETIMEMRI || "",
        ISEMRI: ilk.ISEMRI || "",
      };
      this.grupPopupSatirlar = items;
      this.logoGelenSatirlar = [];
      this.grupPopup = true;

      const uretimEmri = String(ilk.URETIMEMRI || "").trim();
      if (!uretimEmri) {
        console.warn("UretimEmriFisveRef: URETIMEMRI bulunamadı", grup);
        return;
      }
      this.$vs.loading();
      try {
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            metin1: uretimEmri,
            queryKey: "UretimEmriFisveRef",
          }
        );
        this.$vs.loading.close();
        if (response.status == 200) {
          const sonuc = JSON.parse(response.data.data.dataJson) || [];
          console.log("UretimEmriFisveRef", uretimEmri, sonuc);
          this.logoGelenSatirlar = sonuc;
        }
      } catch (error) {
        this.$vs.loading.close();
        console.error("UretimEmriFisveRef hata", error);
        this.$vs.notify({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "UretimEmriFisveRef sorgusu çalıştırılamadı",
          color: "red",
          position: "top-center",
        });
      }
    },
    guncelleOnay() {
      if (!this.logoGelenSatirlar || !this.logoGelenSatirlar.length) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Logodan gelen kayıt bulunamadı",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (!this.grupPopupSatirlar || !this.grupPopupSatirlar.length) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Grup satırı bulunamadı",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "warning",
        title: "Güncelle",
        text: "Güncellemek istiyor musunuz?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: () => {
          this.uretimVeSarfFisiGuncelle();
        },
      });
    },
    async uretimVeSarfFisiGuncelle() {
      const logo = this.logoGelenSatirlar[0] || {};
      const logoLogicalRef =
        logo.LOGICALREF != null ? String(logo.LOGICALREF) : "";
      const porderFicheNo = String(
        logo.PORDERFICHENO != null && logo.PORDERFICHENO !== ""
          ? logo.PORDERFICHENO
          : logo.FICHENO || ""
      ).trim();
      const sourceWsRef =
        logo.SOURCEWSREF != null ? String(logo.SOURCEWSREF) : "";
      const sourcePolnRef =
        logo.SOURCEPOLNREF != null ? String(logo.SOURCEPOLNREF) : "";

      if (!logoLogicalRef || !porderFicheNo) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Logo LOGICALREF veya PORDERFICHENO eksik",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (this.isBosRef(sourceWsRef) || this.isBosRef(sourcePolnRef)) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Logo SOURCEWSREF veya SOURCEPOLNREF eksik",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.guncelleLoading = true;
      this.$vs.loading();
      try {
        for (const satir of this.grupPopupSatirlar) {
          const response = await this.$http.post(
            "v1/Dynamic/GetQueryReplaceData",
            {
              metin1: logoLogicalRef,
              metin2: porderFicheNo,
              metin3: satir.LOGICALREF != null ? String(satir.LOGICALREF) : "",
              metin4: String(satir.DOCTRACKINGNR || "").trim(),
              metin5: sourceWsRef,
              metin6: sourcePolnRef,
              queryKey: "UretimveSarfFisiGuncelle",
            }
          );
          console.log(
            "UretimveSarfFisiGuncelle",
            {
              metin1: logoLogicalRef,
              metin2: porderFicheNo,
              metin3: satir.LOGICALREF,
              metin4: satir.DOCTRACKINGNR,
              metin5: sourceWsRef,
              metin6: sourcePolnRef,
            },
            response && response.data
          );
        }
        this.$vs.loading.close();
        this.guncelleLoading = false;
        this.$vs.notify({
          title: "Başarılı",
          text: "Güncelleme tamamlandı",
          color: "success",
          position: "top-center",
        });
        this.grupPopup = false;
        await this.listele();
      } catch (error) {
        this.$vs.loading.close();
        this.guncelleLoading = false;
        console.error("UretimveSarfFisiGuncelle hata", error);
        this.$vs.notify({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Güncelleme sırasında hata oluştu",
          color: "red",
          position: "top-center",
        });
      }
    },
    toInParam(values) {
      // IN (@KRITER1) → 'E0001','E0002',...
      return (values || [])
        .map((v) =>
          String(v == null ? "" : v)
            .trim()
            .replace(/'/g, "''")
        )
        .filter((v) => v)
        .map((v) => `'${v}'`)
        .join(",");
    },
    async uretimFisleriniGetirLocal(docNrs) {
      if (!docNrs || !docNrs.length) return [];
      const response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
        metin1: this.toInParam(docNrs),
        queryKey: "UretimFisleriniGetirLocal",
      });
      if (response.status != 200) return [];
      return JSON.parse(response.data.data.dataJson) || [];
    },
    async listele() {
      if (!this.baslangicTarih || !this.bitisTarih) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Başlangıç ve bitiş tarihlerini seçiniz",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (moment(this.baslangicTarih).isAfter(moment(this.bitisTarih), "day")) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Başlangıç tarihi bitiş tarihinden büyük olamaz",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      this.$vs.loading();
      this.tumSatirlar = [];
      this.dataSource = this.emptyDataSource();
      try {
        // SQL: DATE_ >= @KRITER1 AND DATE_ < @KRITER2 → bitiş günü dahil için +1 gün
        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          {
            metin1: this.formatSqlTarih(this.baslangicTarih),
            metin2: this.formatSqlTarih(
              moment(this.bitisTarih).add(1, "day").toDate()
            ),
            queryKey: "UretimveSarfFisleriGetir",
          }
        );
        if (response.status != 200) {
          this.$vs.loading.close();
          return;
        }

        const satirlar = JSON.parse(response.data.data.dataJson) || [];
        console.log("UretimveSarfFisleriGetir", satirlar);

        const uniqueDocNrs = [
          ...new Set(
            satirlar
              .filter((s) => this.isUretim(s.FisTipi))
              .map((s) => s.DOCTRACKINGNR)
              .filter((v) => v != null && String(v).trim() !== "")
          ),
        ];

        const lokalSatirlar = await this.uretimFisleriniGetirLocal(
          uniqueDocNrs
        );
        console.log("UretimFisleriniGetirLocal", lokalSatirlar);

        // Üretim DOCNO ve Sarf DOCNO üzerinden aynı gruba bağla
        const byUretimDoc = {};
        const bySarfDoc = {};
        lokalSatirlar.forEach((lokal) => {
          if (!lokal) return;
          const bilgi = {
            Grup: String(lokal.URETIMDOCNO || "").trim(),
            URETIMDOCNO: String(lokal.URETIMDOCNO || "").trim(),
            SARFDOCNO: String(lokal.SARFDOCNO || "").trim(),
            URETIMEMRI: String(lokal.URETIMEMRI || "").trim(),
            ISEMRI: String(lokal.ISEMRI || "").trim(),
          };
          if (bilgi.URETIMDOCNO) byUretimDoc[bilgi.URETIMDOCNO] = bilgi;
          if (bilgi.SARFDOCNO) bySarfDoc[bilgi.SARFDOCNO] = bilgi;
        });

        const eslesmisSatirlar = this.grupDurumlariniHesapla(
          satirlar.map((row) => {
            const docNr = String(row.DOCTRACKINGNR || "").trim();
            const bilgi = byUretimDoc[docNr] || bySarfDoc[docNr] || null;
            return {
              ...row,
              Grup: bilgi ? bilgi.Grup : docNr || "-",
              URETIMDOCNO: bilgi ? bilgi.URETIMDOCNO : "",
              SARFDOCNO: bilgi ? bilgi.SARFDOCNO : "",
              URETIMEMRI: bilgi ? bilgi.URETIMEMRI : "",
              ISEMRI: bilgi ? bilgi.ISEMRI : "",
            };
          })
        );

        console.log("Eşleşmiş satırlar", eslesmisSatirlar);
        this.tumSatirlar = eslesmisSatirlar;
        this.filtreUygula();
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        console.error("Listele hata", error);
        this.$vs.notify({
          title: "Hata",
          text:
            (error.response &&
              error.response.data &&
              error.response.data.Message) ||
            "Sorgu çalıştırılamadı",
          color: "red",
          position: "top-center",
        });
      }
    },
  },
};
</script>

<style scoped>
#uretim-fisi-takip-page {
  padding: 10px;
}

.tarih-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  margin-bottom: 4px;
}
</style>
