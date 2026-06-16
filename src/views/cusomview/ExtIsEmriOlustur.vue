<template>
  <div class="ext-is-emri-olustur">
    <div class="vx-row w-full mb-4">
      <div class="vx-col w-full lg:w-10/12">
        <div class="vx-row">
          <div class="vx-col w-full lg:w-8/12 mt-1">
            <label>Üretilecek Plaka</label>
            <v-select
              class="w-full"
              label="KOD"
              :filterable="false"
              :options="plakaList"
              v-model="plakaSecim"
              :reduce="(item) => item"
              :getOptionLabel="(item) => (item ? item.KOD : '')"
              @search="plakaOnSearch"
            >
              <template slot="no-options">Ara..</template>
              <template slot="option" slot-scope="option">
                <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">
                  {{ option.KOD }} - {{ option.AD }}
                </div>
              </template>
            </v-select>
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              type="number"
              label="Miktar"
              v-model="headerModel.miktar"
            />
          </div>
          <div class="vx-col w-full lg:w-2/12">
            <vs-input
              class="w-full"
              label="Makine"
              v-model="headerModel.makine"
              disabled
            />
          </div>
        </div>
      </div>

      <div class="vx-col w-full lg:w-2/12 mt-5">
        <vs-button class="w-full mt-3" color="success" @click="kaydet()"
          >Kaydet
        </vs-button>
      </div>
    </div>

    <div class="ext-sections">
      <div
        v-for="section in extSections"
        :key="section.key"
        class="ext-section"
      >
        <div class="vx-row items-center mb-2">
          <div class="vx-col w-full lg:w-6/12">
            <h4 class="mb-2">{{ section.label }}</h4>
          </div>
          <div class="vx-col w-full lg:w-6/12 text-right">
            <vs-button
              color="primary"
              type="filled"
              size="small"
              @click="hmEklePopupAc(section.key)"
              >Kod Ekle (HM)</vs-button
            >
          </div>
        </div>

        <DxDataGrid
          :data-source="extRows[section.key]"
          :show-borders="true"
          :show-row-lines="true"
          :row-alternation-enabled="true"
          :column-auto-width="true"
          :word-wrap-enabled="true"
          height="260"
          :remote-operations="false"
          :no-data-text="'Satır yok'"
          @row-updating="(e) => oranRowUpdating(section.key, e)"
        >
          <DxEditing mode="cell" :allow-updating="true" />
          <DxColumn data-field="KOD" caption="Kod" :allow-editing="false" />
          <DxColumn data-field="AD" caption="Ad" :allow-editing="false" />
          <DxColumn
            data-field="ORAN"
            caption="Oran"
            alignment="right"
            data-type="number"
            format="#,##0.00"
            :allow-editing="true"
          />
          <DxColumn
            caption="İşlem"
            :width="110"
            alignment="center"
            :allow-editing="false"
            cell-template="silTemplate"
          />
          <template #silTemplate="{ data }">
            <vs-button
              color="danger"
              type="border"
              size="small"
              @click="satirSil(section.key, data.rowIndex)"
              >Sil</vs-button
            >
          </template>
        </DxDataGrid>
      </div>
    </div>

    <vs-popup
      style="z-index: 50 !important"
      :title="`Kod Ekle (HM) - ${hmTargetExtLabel}`"
      :active.sync="hmPopup"
    >
      <div class="vx-row mt-2 mb-6" style="height: 500px">
        <div class="vx-col w-full lg:w-6/12">
          <label>Hammadde Seç</label>
          <v-select
            class="w-full"
            label="KOD"
            :filterable="false"
            :options="hmKodList"
            v-model="hmKodSecim"
            :reduce="(item) => item"
            :getOptionLabel="(item) => (item ? item.KOD : '')"
            @search="hmOnSearch"
          >
            <template slot="no-options">Ara..</template>
            <template slot="option" slot-scope="option">
              <div class="d-center">{{ option.KOD }} - {{ option.AD }}</div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.KOD }} - {{ option.AD }}
              </div>
            </template>
          </v-select>
        </div>

        <div class="vx-col w-full lg:w-3/12">
          <vs-input
            class="w-full"
            type="number"
            label="Oran"
            v-model="hmOran"
          />
        </div>

        <div class="vx-col w-full lg:w-3/12 mt-5">
          <vs-button class="w-full mt-1" color="success" @click="hmSatirEkle()"
            >Ekle</vs-button
          >
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import { DxDataGrid, DxColumn, DxEditing } from "devextreme-vue/data-grid";
import vSelect from "vue-select";

export default {
  name: "ext-is-emri-olustur",
  components: { DxDataGrid, DxColumn, DxEditing, vSelect },
  props: ["comp"],
  data() {
    return {
      kriterler1: null,
      extMpsSablonList: [],
      headerModel: {
        plaka: null,
        makine: "EXT1",
        miktar: null,
      },

      plakaList: [],
      plakaSecim: null,

      extSections: [
        { key: "EXT1", label: "EXT1 (D120/1)" },
        { key: "EXT2", label: "EXT2 (D120/2)" },
        { key: "EXT3", label: "EXT3 (D60)" },
      ],
      extRows: {
        EXT1: [],
        EXT2: [],
        EXT3: [],
      },

      hmPopup: false,
      hmTargetExt: null,
      hmKodList: [],
      hmKodSecim: null,
      hmOran: 0,
    };
  },
  computed: {
    hmTargetExtLabel() {
      return this.extSectionLabel(this.hmTargetExt);
    },
  },
  created() {
    this.extMpsSablonGetir();
  },
  watch: {
    plakaSecim(val) {
      this.headerModel.plaka = val;
    },
  },
  methods: {
    extSectionLabel(extKey) {
      const section = this.extSections.find((s) => s.key === extKey);
      return section ? section.label : extKey || "";
    },
    async extMpsSablonGetir() {
      this.$vs.loading();
      this.kriterler1 = {
        queryKey: "ExtMpsSablon",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((response) => {
          this.$vs.loading.close();
          var satirlar = [];
          try {
            satirlar = JSON.parse(response.data.data.dataJson || "[]");
          } catch (e) {
            satirlar = [];
          }

          if (
            satirlar &&
            satirlar.length > 0 &&
            satirlar[0] &&
            satirlar[0].JSON
          ) {
            var sablonJson = null;
            try {
              sablonJson = JSON.parse(satirlar[0].JSON);
            } catch (e) {
              sablonJson = null;
            }

            // eslint-disable-next-line no-console
            console.log(
              "[ExtIsEmriOlustur] ExtMpsSablon parsed JSON",
              sablonJson
            );

            if (sablonJson) {
              // EXT1/EXT2/EXT3 tablolarını doldur
              this.extRows.EXT1 = Array.isArray(sablonJson.EXT1)
                ? sablonJson.EXT1
                : [];
              this.extRows.EXT2 = Array.isArray(sablonJson.EXT2)
                ? sablonJson.EXT2
                : [];
              this.extRows.EXT3 = Array.isArray(sablonJson.EXT3)
                ? sablonJson.EXT3
                : [];
            }
          }
        })
        .catch((error) => {
          this.$vs.loading.close && this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data,
            color: "danger",
            position: "top-center",
          });
        });
    },
    oranRowUpdating(extKey, e) {
      const oldOran =
        e && e.oldData && e.oldData.ORAN != null ? Number(e.oldData.ORAN) : 0;
      const newOran =
        e && e.newData && e.newData.ORAN != null ? Number(e.newData.ORAN) : NaN;
      if (Number.isNaN(newOran)) return;

      if (newOran <= 0) {
        e.cancel = true;
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran 0'dan büyük olmalıdır..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (newOran > 100) {
        e.cancel = true;
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran 100'den büyük olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const rows = this.extRows[extKey] || [];
      let toplam = 0;
      for (let i = 0; i < rows.length; i++) {
        toplam += Number(rows[i].ORAN) || 0;
      }
      const yeniToplam = toplam - oldOran + newOran;
      if (yeniToplam > 100) {
        e.cancel = true;
        this.$vs.notify({
          title: "Uyarı",
          text: `${this.extSectionLabel(extKey)} oranların toplamı 100'ü geçemez..! (Mevcut: ${toplam})`,
          color: "danger",
          position: "top-center",
          time: 5000,
        });
      }
    },
    plakaOnSearch(search, loading) {
      if (!search) return;
      if (search.length >= 3) {
        loading(true);
        this.plakaSearch(loading, search);
      }
    },
    plakaSearch(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "ExtMpsPlKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.plakaList = JSON.parse(res.data.data.dataJson || "[]");
          loading(false);
        })
        .catch(() => {
          loading(false);
        });
    },

    hmEklePopupAc(extKey) {
      this.hmTargetExt = extKey;
      this.hmKodList = [];
      this.hmKodSecim = null;
      this.hmOran = 0;
      this.hmPopup = true;
    },
    hmOnSearch(search, loading) {
      if (!search) return;
      if (search.length >= 4) {
        loading(true);
        this.hmSearch(loading, search);
      }
    },
    hmSearch(loading, search) {
      this.kriterler1 = {
        metin1: search.toUpperCase(),
        queryKey: "Uts2HmKodBul",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then((res) => {
          this.hmKodList = JSON.parse(res.data.data.dataJson || "[]");
          loading(false);
        })
        .catch(() => {
          loading(false);
        });
    },
    hmSatirEkle() {
      if (!this.hmTargetExt) return;
      if (
        this.hmOran == null ||
        this.hmOran == undefined ||
        Number(this.hmOran) === 0
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (Number(this.hmOran) > 100) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Oran 100'den büyük olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }
      if (!this.hmKodSecim || !this.hmKodSecim.KOD) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Hammadde Seçimi Boş Olamaz..!",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      const mevcutRows = this.extRows[this.hmTargetExt] || [];
      let mevcutToplam = 0;
      for (let i = 0; i < mevcutRows.length; i++) {
        mevcutToplam += Number(mevcutRows[i].ORAN) || 0;
      }
      const yeniToplam = mevcutToplam + Number(this.hmOran);
      // eslint-disable-next-line no-console
      console.log("[ExtIsEmriOlustur] HM ekle kontrol", {
        EXT: this.hmTargetExt,
        SECIM: this.hmKodSecim
          ? { KOD: this.hmKodSecim.KOD, AD: this.hmKodSecim.AD }
          : null,
        ORAN: Number(this.hmOran),
        MEVCUT_TOPLAM: mevcutToplam,
        YENI_TOPLAM: yeniToplam,
      });
      if (yeniToplam > 100) {
        this.$vs.notify({
          title: "Uyarı",
          text: `${this.extSectionLabel(this.hmTargetExt)} oranların toplamı 100'ü geçemez..! (Mevcut: ${mevcutToplam})`,
          color: "danger",
          position: "top-center",
          time: 5000,
        });
        return;
      }

      const row = {
        KOD: this.hmKodSecim.KOD,
        AD: this.hmKodSecim.AD,
        ORAN: Number(this.hmOran),
      };
      this.extRows[this.hmTargetExt].push(row);
      // eslint-disable-next-line no-console
      console.log("[ExtIsEmriOlustur] HM satır eklendi", {
        EXT: this.hmTargetExt,
        ROW: row,
        TOPLAM: yeniToplam,
        ROWS: this.extRows[this.hmTargetExt],
      });
      this.hmOran = 0;
      this.hmKodSecim = null;
    },
    satirSil(extKey, rowIndex) {
      if (!this.extRows[extKey]) return;
      this.extRows[extKey].splice(rowIndex, 1);
    },

    kaydet() {
      if (!this.headerModel.plaka || !this.headerModel.plaka.KOD) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Üretilecek plaka seçiniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }
      if (
        this.headerModel.miktar === null ||
        this.headerModel.miktar === undefined ||
        this.headerModel.miktar === ""
      ) {
        this.$vs.notify({
          title: "Uyarı",
          text: "Miktar giriniz.",
          color: "warning",
          position: "top-center",
        });
        return;
      }

      for (const section of this.extSections) {
        const rows = this.extRows[section.key] || [];
        if (rows.length === 0) {
          this.$vs.notify({
            color: "warning",
            title: "Uyarı",
            text: `${section.label} tablosunda en az 1 satır olmalıdır.`,
            position: "top-center",
          });
          return;
        }
        let toplam = 0;
        for (let i = 0; i < rows.length; i++) {
          toplam += Number(rows[i].ORAN) || 0;
        }
        if (Math.abs(toplam - 100) > 0.01) {
          this.$vs.notify({
            color: "danger",
            title: "Uyarı",
            text: `${section.label} oranların toplamı 100 olmalıdır..!`,
            position: "top-center",
          });
          return;
        }
      }

      const extToRequestRows = (rows) =>
        (rows || []).map((r) => ({
          KOD: r.KOD,
          ORAN: Number(r.ORAN),
        }));

      var jsonarry = {
        EXT1: extToRequestRows(this.extRows.EXT1),
        EXT2: extToRequestRows(this.extRows.EXT2),
        EXT3: extToRequestRows(this.extRows.EXT3),
      };

      const payload = {
        MIKTAR: Number(this.headerModel.miktar),
        KOD: this.headerModel.plaka.KOD,
        TEZGAH: this.headerModel.makine,
        JSONMODEL: JSON.stringify(jsonarry),
      };

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "Ext İş Emri Oluştur",
        text: "Kaydetmek istediğinize emin misiniz ?",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();

          const request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(payload),
            MacroKey: "ExtIsemriOlustur",
          };

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              this.$vs.loading.close();
              var response = JSON.parse(response0.data.data);
              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı",
                  color: "success",
                  position: "top-center",
                });
                this.$vs.dialog({
                  title: "İş Emri Kaydı Oluşturuldu",
                  text: response.data,
                  color: "success",
                  acceptText: "Tamam",
                });
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" +
                    response.message,
                  color: "danger",
                  position: "top-center",
                  time: 6000,
                });
                this.$vs.dialog({
                  title: "İş Emri Kaydı Başarısız..!",
                  text: response.message,
                  color: "danger",
                  acceptText: "Tamam",
                });
                return;
              }
            })
            .catch((response) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },
  },
};
</script>

<style scoped>
.ext-section {
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 14px;
}

/* vuesax popup content can clip vue-select dropdown; keep it visible */
.ext-is-emri-olustur ::v-deep .hm-popup .vs-popup {
  height: 500px;
  max-height: 500px;
}

.ext-is-emri-olustur ::v-deep .hm-popup .vs-popup--content {
  max-height: 500px;
  overflow: visible !important;
}
</style>
