<template>
  <div class="onay-detail">
    <div class="onay-detail__grid">
      <!-- Talep Eden -->
      <div class="onay-detail__card">
        <div class="onay-detail__title">Talep Bilgisi</div>
        <div class="onay-detail__row onay-detail__row--2col">
          <div>
            <span class="onay-detail__label">Talep Eden Bölüm</span>
            <span class="onay-detail__value">{{ bolum || "-" }}</span>
          </div>
          <div>
            <span class="onay-detail__label">Talep Eden Personel</span>
            <span class="onay-detail__value">{{ kisi || "-" }}</span>
          </div>
        </div>
        <div class="onay-detail__row" v-if="talepmiktari">
          <span class="onay-detail__label">Talep Miktarı</span>
          <span class="onay-detail__value">{{ talepmiktari }}</span>
        </div>
        <div class="onay-detail__row">
          <span class="onay-detail__label">Talep Notu</span>
          <span class="onay-detail__value">{{ talepNotu || "-" }}</span>
        </div>
      </div>

      <!-- Satır Notları -->
      <div class="onay-detail__card">
        <div class="onay-detail__title">Satır Notları</div>
        <div class="onay-detail__row">
          <span class="onay-detail__label">Satır Notlar 1</span>
          <span class="onay-detail__value">{{ not1 || "-" }}</span>
        </div>
        <div class="onay-detail__row">
          <span class="onay-detail__label">Satır Notlar 2</span>
          <span class="onay-detail__value">{{ not2 || "-" }}</span>
        </div>
        <div class="onay-detail__row">
          <span class="onay-detail__label">Satır Notlar 3</span>
          <span class="onay-detail__value">{{ not3 || "-" }}</span>
        </div>
        <div class="onay-detail__row">
          <span class="onay-detail__label">Satır Notlar 4</span>
          <span class="onay-detail__value">{{ not4 || "-" }}</span>
        </div>
      </div>

      <!-- Son Alımlar -->
      <div class="onay-detail__card onay-detail__card--compact">
        <div class="onay-detail__title">Son Alımlar</div>
        <div class="onay-detail__mini-grid">
          <div
            class="onay-detail__mini"
            v-for="(item, i) in alimOzet"
            :key="'alim-' + i"
          >
            <div class="onay-detail__mini-head">Alım {{ i + 1 }}</div>
            <div class="onay-detail__mini-line">{{ item.tarih || "-" }}</div>
            <div class="onay-detail__mini-line">{{ item.miktar || "-" }}</div>
            <div class="onay-detail__mini-line onay-detail__mini-price">
              {{ item.fiyat || "-" }}
            </div>
          </div>
          <div
            class="onay-detail__empty"
            v-if="!alimOzet.some((x) => x.tarih || x.miktar || x.fiyat)"
          >
            Kayıt yok
          </div>
        </div>
      </div>

      <!-- Alınan Teklifler -->
      <div class="onay-detail__card onay-detail__card--compact">
        <div class="onay-detail__title">Alınan Teklifler</div>
        <div class="onay-detail__mini-grid">
          <div
            class="onay-detail__mini"
            v-for="(item, i) in teklifOzet"
            :key="'teklif-' + i"
          >
            <div class="onay-detail__mini-head">Teklif {{ i + 1 }}</div>
            <div class="onay-detail__firm">{{ item.tedarikci || "-" }}</div>
            <div class="onay-detail__mini-line onay-detail__mini-price">
              {{ item.fiyat || "-" }}
            </div>
          </div>
          <div
            class="onay-detail__empty"
            v-if="!teklifOzet.some((x) => x.tedarikci || x.fiyat)"
          >
            Kayıt yok
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment";

export default {
  name: "satinalmaonayDetailView",
  props: {
    alimlar: {
      type: Array,
      default: () => [],
    },
    teklifler: {
      type: Array,
      default: () => [],
    },
    artNo: {
      type: String,
      default: "",
    },
    bolum: {
      type: String,
      default: "",
    },
    kisi: {
      type: String,
      default: "",
    },
    note0: {
      type: String,
      default: "",
    },
    note1: {
      type: String,
      default: "",
    },
    note2: {
      type: String,
      default: "",
    },
    strnot1: {
      type: String,
      default: "",
    },
    strnot2: {
      type: String,
      default: "",
    },
    strnot3: {
      type: String,
      default: "",
    },
    strnot4: {
      type: String,
      default: "",
    },
    talepmiktari: {
      type: [String, Number],
      default: "",
    },
    kod: {
      type: String,
      default: "",
    },
  },
  computed: {
    talepNotu() {
      return [this.note0, this.note1, this.note2]
        .map((n) => this.clean(n))
        .filter(Boolean)
        .join(", ");
    },
    not1() {
      return this.clean(this.strnot1);
    },
    not2() {
      return this.clean(this.strnot2);
    },
    not3() {
      return this.clean(this.strnot3);
    },
    not4() {
      return this.clean(this.strnot4);
    },
    alimOzet() {
      const list = (this.alimlar || [])
        .filter((s) => s.KOD == this.kod)
        .slice(0, 3);
      return [0, 1, 2].map((i) => {
        const or = list[i];
        if (!or) return { tarih: "", miktar: "", fiyat: "" };
        return {
          tarih: this.formatDate(or.TARIH),
          miktar: `${or.SF_MIKTAR || ""} ${or.SF_UNIT || ""}`.trim(),
          fiyat: `${or.OR_FIYAT || ""} ${or.PRICEUNIT || ""}`.trim(),
        };
      });
    },
    teklifOzet() {
      const list = (this.teklifler || [])
        .filter((s) => s.ARTNO == this.artNo)
        .slice(0, 3);
      return [0, 1, 2].map((i) => {
        const or = list[i];
        if (!or) return { tedarikci: "", fiyat: "" };
        return {
          tedarikci: or.AD || "",
          fiyat: `${or.OR_FIYAT || ""} ${or.PRICEUNIT || ""}`.trim(),
        };
      });
    },
  },
  methods: {
    clean(val) {
      if (val === undefined || val === null) return "";
      return String(val).trim();
    },
    formatDate(newDate) {
      if (!newDate) return "";
      return moment(newDate).format("DD/MM/YYYY");
    },
  },
};
</script>

<style scoped>
.onay-detail {
  font-size: 11px;
  line-height: 1.35;
  padding: 6px 4px;
  width: 100%;
}

.onay-detail__grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr 1.1fr 1.3fr;
  gap: 8px;
}

.onay-detail__card {
  background: #f7f4ea;
  border: 1px solid #e6dfc8;
  border-radius: 6px;
  padding: 8px 10px;
  min-width: 0;
}

.onay-detail__card--compact {
  background: #f3f6f1;
  border-color: #d5e0d2;
}

.onay-detail__title {
  font-size: 11px;
  font-weight: 700;
  color: #5a4a2f;
  margin-bottom: 6px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.onay-detail__row {
  display: flex;
  flex-direction: column;
  margin-bottom: 6px;
}

.onay-detail__row--2col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.onay-detail__row--2col > div {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.onay-detail__label {
  font-size: 10px;
  color: #8a7a5a;
  font-weight: 600;
}

.onay-detail__value {
  font-size: 12px;
  color: #2d2d2d;
  font-weight: 600;
  word-break: break-word;
}

.onay-detail__mini-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
}

.onay-detail__mini {
  background: rgba(255, 255, 255, 0.65);
  border-radius: 4px;
  padding: 4px 6px;
  min-width: 0;
}

.onay-detail__mini-head {
  font-size: 10px;
  font-weight: 700;
  color: #6b5a3c;
  margin-bottom: 2px;
}

.onay-detail__mini-line {
  font-size: 10px;
  color: #333;
}

.onay-detail__firm {
  font-size: 11px;
  color: #222;
  font-weight: 600;
  word-break: break-word;
  white-space: normal;
  line-height: 1.3;
  margin-bottom: 2px;
}

.onay-detail__mini-price {
  font-weight: 700;
  color: #1f6b3a;
}

.onay-detail__empty {
  grid-column: 1 / -1;
  font-size: 10px;
  color: #999;
  padding: 4px 0;
}

@media (max-width: 1200px) {
  .onay-detail__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .onay-detail__grid {
    grid-template-columns: 1fr;
  }

  .onay-detail__mini-grid {
    grid-template-columns: 1fr;
  }
}
</style>
