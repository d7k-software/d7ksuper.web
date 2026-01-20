<template>
  <div style="padding: 1rem">
    <!-- Arama ve Yenile -->
    <div
      class="d-flex justify-content-between align-items-center mb-3"
      style="gap: 1rem; flex-wrap: wrap"
    >
      <div style="flex: 1; min-width: 300px; max-width: 500px">
        <vs-input
          v-model="aramaMetni"
          placeholder="Evrak No, Müşteri Kodu veya Müşteri Adı ile ara..."
          icon-pack="feather"
          icon="icon-search"
          style="width: 100%"
        />
      </div>
      <vs-button
        color="primary"
        icon-pack="feather"
        icon="icon-refresh-cw"
        @click="getB2BSiparisOnayEvraklari"
        :disabled="loading"
      >
        Yenile
      </vs-button>
    </div>

    <!-- Tablo Container -->
    <div
      style="
        height: 60vh;
        overflow-y: auto;
        border: 1px solid #dee2e6;
        border-radius: 0.25rem;
      "
    >
      <table
        class="table table-hover table-striped mb-0"
        style="margin-bottom: 0"
      >
        <thead
          style="
            position: sticky;
            top: 0;
            background-color: #f8f9fa;
            z-index: 10;
          "
        >
          <tr>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Evrak No
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Müşteri Kodu
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Müşteri Adı
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Oluşturma Tarihi
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Teslim Tarihi
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Rev. Teslim Tarihi
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
                text-align: right;
              "
            >
              Tutar
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Para Birimi
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
                text-align: center;
              "
            >
              Onay Sayısı
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
              "
            >
              Notlar
            </th>
            <th
              style="
                background-color: #f8f9fa;
                border-bottom: 2px solid #dee2e6;
                padding: 12px;
                font-weight: 600;
                text-align: center;
                position: sticky;
                right: 0;
                background-color: #f8f9fa;
              "
            >
              İşlem
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in filtrelenmisEvraklar"
            :key="item.EVRAKNO"
            @dblclick="evrakDetayGoster(item)"
            style="cursor: pointer"
          >
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.EVRAKNO }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.MUSTERIKODU }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.MUSTERIADI }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.OLUSTURMATARIH }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.TESLIMTARIHI }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.REVTESLIMTARIHI }}
            </td>
            <td
              style="
                padding: 10px;
                border-bottom: 1px solid #dee2e6;
                text-align: right;
              "
            >
              {{ formatNumber(item.TUTAR) }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.PRICEUNIT }}
            </td>
            <td
              style="
                padding: 10px;
                border-bottom: 1px solid #dee2e6;
                text-align: center;
              "
            >
              {{ item.ONAYSAYISI }}
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #dee2e6">
              {{ item.SIPLEILGILINOTLAR_1 }}
            </td>
            <td
              style="
                padding: 10px;
                border-bottom: 1px solid #dee2e6;
                text-align: center;
                position: sticky;
                right: 0;
                background-color: white;
              "
            >
              <vs-button
                color="primary"
                size="small"
                icon-pack="feather"
                icon="icon-eye"
                @click.stop="evrakDetayGoster(item)"
              >
                Detay
              </vs-button>
            </td>
          </tr>
          <tr v-if="filtrelenmisEvraklar.length === 0">
            <td
              colspan="11"
              style="padding: 20px; text-align: center; color: #6c757d"
            >
              {{ aramaMetni ? "Arama sonucu bulunamadı" : "Veri bulunamadı" }}
            </td>
          </tr>
        </tbody>
        <tfoot
          v-if="filtrelenmisEvraklar.length > 0"
          style="
            position: sticky;
            bottom: 0;
            background-color: #f8f9fa;
            z-index: 10;
          "
        >
          <tr>
            <td
              colspan="6"
              style="
                padding: 12px;
                font-weight: 600;
                border-top: 2px solid #dee2e6;
                text-align: right;
              "
            >
              Toplam:
            </td>
            <td
              style="
                padding: 12px;
                font-weight: 600;
                border-top: 2px solid #dee2e6;
                text-align: right;
              "
            >
              {{ formatNumber(toplamTutar) }}
            </td>
            <td
              colspan="4"
              style="padding: 12px; border-top: 2px solid #dee2e6"
            ></td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Detay Popup -->
    <vs-popup
      fullscreen
      class="holamundo"
      title="Sipariş Detayları"
      :active.sync="popupDetay"
      style="z-index: 20000 !important"
    >
      <div class="vx-row" v-if="selectedEvrak" style="margin-bottom: 1.5rem">
        <div class="vx-col w-full">
          <div
            style="
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              padding: 1rem;
              border-radius: 0.5rem;
              margin-bottom: 1rem;
            "
          >
            <h5
              style="
                color: white;
                margin: 0;
                font-weight: 600;
                font-size: 1.1rem;
              "
            >
              <feather-icon
                icon="FileTextIcon"
                size="18"
                style="vertical-align: middle; margin-right: 0.5rem"
              ></feather-icon>
              Evrak Bilgileri
            </h5>
          </div>

          <div
            style="
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 1rem;
            "
          >
            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #667eea;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Evrak No
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.EVRAKNO }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #667eea;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Müşteri Kodu
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.MUSTERIKODU }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #667eea;
                grid-column: span 2;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Müşteri Adı
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.MUSTERIADI }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #28a745;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Oluşturma Tarihi
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.OLUSTURMATARIH }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #28a745;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Teslim Tarihi
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.TESLIMTARIHI }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #ffc107;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Tutar
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ formatNumber(selectedEvrak.TUTAR) }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #ffc107;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Para Birimi
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.PRICEUNIT }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #17a2b8;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Statü
              </div>
              <div style="font-size: 0.9rem; font-weight: 600; color: #212529">
                {{ selectedEvrak.STATU }}
              </div>
            </div>

            <div
              style="
                background: #f8f9fa;
                padding: 0.75rem;
                border-radius: 0.375rem;
                border-left: 3px solid #17a2b8;
                grid-column: span 4;
              "
            >
              <div
                style="
                  font-size: 0.7rem;
                  color: #6c757d;
                  margin-bottom: 0.25rem;
                  font-weight: 500;
                "
              >
                Notlar
              </div>
              <div
                style="
                  font-size: 0.85rem;
                  color: #212529;
                  word-wrap: break-word;
                "
              >
                {{ selectedEvrak.SIPLEILGILINOTLAR_1 || "-" }}
              </div>
            </div>
          </div>

          <!-- İşlem Butonları -->
          <div
            style="
              display: flex;
              gap: 1rem;
              margin-top: 1rem;
              justify-content: flex-end;
            "
          >
            <vs-button
              color="danger"
              icon-pack="feather"
              icon="icon-x-circle"
              @click="redPopupAc"
            >
              Red
            </vs-button>
            <vs-button
              color="success"
              icon-pack="feather"
              icon="icon-check-circle"
              @click="onayPopupAc"
            >
              Onay
            </vs-button>
          </div>
        </div>
      </div>

      <!-- Detay Tablosu -->
      <div class="vx-row" v-if="detayData && detayData.length > 0">
        <div class="vx-col w-full">
          <h5 style="margin-bottom: 0.75rem; font-weight: 600">
            Sipariş Kalemleri
          </h5>

          <!-- Üst Fiyat Özeti -->
          <div
            style="
              background: #e7f3ff;
              padding: 0.75rem 1rem;
              border-radius: 0.375rem;
              margin-bottom: 0.75rem;
              border: 1px solid #b3d9ff;
            "
          >
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 1rem;
              "
            >
              <div>
                <span
                  style="font-size: 0.75rem; color: #6c757d; font-weight: 500"
                  >Toplam Fiyat:</span
                >
                <span
                  style="
                    font-size: 1.1rem;
                    font-weight: 700;
                    color: #28a745;
                    margin-left: 0.5rem;
                  "
                  >{{ formatNumber(detayToplamFiyat) }}</span
                >
              </div>
              <div>
                <span
                  style="font-size: 0.75rem; color: #6c757d; font-weight: 500"
                  >Kalem Sayısı:</span
                >
                <span
                  style="
                    font-size: 1rem;
                    font-weight: 600;
                    color: #212529;
                    margin-left: 0.5rem;
                  "
                  >{{ detayData.length }}</span
                >
              </div>
            </div>
          </div>

          <div
            style="
              height: 60vh;
              overflow-y: auto;
              overflow-x: auto;
              border: 1px solid #dee2e6;
              border-radius: 0.25rem;
            "
          >
            <table
              class="table table-hover table-striped mb-0"
              style="margin-bottom: 0; font-size: 0.875rem"
            >
              <thead
                style="
                  position: sticky;
                  top: 0;
                  background-color: #f8f9fa;
                  z-index: 10;
                "
              >
                <tr>
                  <th
                    v-for="key in detayKolonSira"
                    :key="key"
                    :style="{
                      backgroundColor: '#f8f9fa',
                      borderBottom: '2px solid #dee2e6',
                      padding: '8px 10px',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      whiteSpace: 'nowrap',
                      textAlign:
                        key === 'BIRIMFIYAT' ||
                        key === 'ESKIBIRIMFIYAT' ||
                        key === 'TOPLAMFIYAT'
                          ? 'right'
                          : 'left',
                    }"
                  >
                    {{ detayKolonBasliklar[key] || key }}
                  </th>
                  <th
                    style="
                      background-color: #f8f9fa;
                      border-bottom: 2px solid #dee2e6;
                      padding: 8px 10px;
                      font-weight: 600;
                      font-size: 0.8rem;
                      white-space: nowrap;
                      text-align: center;
                    "
                  >
                    Resim
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in detayData"
                  :key="index"
                  :style="{
                    backgroundColor:
                      item.BEDELSIZ === 1
                        ? '#d4edda'
                        : item.BIRIMTALEPTUTARDURUM === 'VAR'
                        ? '#fff3cd'
                        : 'transparent',
                    borderLeft:
                      item.BIRIMTALEPTUTARDURUM === 'VAR'
                        ? '4px solid #ffc107'
                        : item.BEDELSIZ === 1
                        ? '4px solid #28a745'
                        : 'none',
                  }"
                >
                  <td
                    v-for="key in detayKolonSira"
                    :key="key"
                    :style="{
                      padding: '8px 10px',
                      borderBottom: '1px solid #dee2e6',
                      textAlign:
                        key === 'BIRIMFIYAT' ||
                        key === 'ESKIBIRIMFIYAT' ||
                        key === 'TOPLAMFIYAT'
                          ? 'right'
                          : 'left',
                    }"
                  >
                    <span
                      v-if="
                        key === 'BIRIMTALEPTUTARDURUM' && item[key] === 'VAR'
                      "
                      class="badge badge-warning"
                      style="font-weight: 600"
                      >VAR</span
                    >
                    <span v-else-if="key === 'MF_MIKTAR'">
                      <span
                        v-if="parseFloat(item[key]) > 0"
                        class="badge badge-warning"
                        style="font-weight: 600"
                        >{{ item[key] }}</span
                      >
                      <span
                        v-else
                        class="badge badge-secondary"
                        style="font-weight: 600"
                        >{{ item[key] }}</span
                      >
                    </span>
                    <span v-else-if="key === 'BEDELSIZ'">
                      <span
                        v-if="item[key] === 1 || item[key] === '1'"
                        class="badge badge-success"
                        style="font-weight: 600"
                        >Evet</span
                      >
                      <span
                        v-else
                        class="badge badge-secondary"
                        style="font-weight: 600"
                        >Hayır</span
                      >
                    </span>
                    <span
                      v-else-if="
                        key === 'TOPLAMFIYAT' ||
                        key === 'BIRIMFIYAT' ||
                        key === 'ESKIBIRIMFIYAT'
                      "
                      >{{ formatNumber(item[key]) }}</span
                    >
                    <span v-else>{{ item[key] }}</span>
                  </td>
                  <td
                    style="
                      padding: 8px 10px;
                      border-bottom: 1px solid #dee2e6;
                      text-align: center;
                    "
                  >
                    <vs-button
                      v-if="item.IMAGE_URL && item.IMAGE_URL.trim() !== ''"
                      color="primary"
                      size="small"
                      icon-pack="feather"
                      icon="icon-image"
                      @click="resimGoster(item.IMAGE_URL)"
                    >
                      Görüntüle
                    </vs-button>
                    <span v-else style="color: #6c757d; font-size: 0.75rem"
                      >-</span
                    >
                  </td>
                </tr>
              </tbody>
              <tfoot
                style="
                  position: sticky;
                  bottom: 0;
                  background-color: #f8f9fa;
                  z-index: 10;
                "
              >
                <tr>
                  <td
                    v-for="key in detayKolonSira"
                    :key="key"
                    :style="{
                      padding: '10px',
                      borderTop: '2px solid #dee2e6',
                      fontWeight: 600,
                      backgroundColor: '#f8f9fa',
                      textAlign:
                        key === 'BIRIMFIYAT' ||
                        key === 'ESKIBIRIMFIYAT' ||
                        key === 'TOPLAMFIYAT'
                          ? 'right'
                          : 'left',
                    }"
                  >
                    <span
                      v-if="key === 'TOPLAMFIYAT'"
                      style="color: #28a745; font-size: 0.95rem"
                    >
                      {{ formatNumber(detayToplamFiyat) }}
                    </span>
                    <span
                      v-else-if="key === 'KOD'"
                      style="font-weight: 600; color: #212529"
                    >
                      Toplam
                    </span>
                    <span
                      v-else-if="
                        key === 'PRICEUNIT' && detayData && detayData.length > 0
                      "
                      style="font-weight: 600; color: #212529"
                    >
                      {{ detayData[0].PRICEUNIT || "" }}
                    </span>
                    <span v-else></span>
                  </td>
                  <td
                    style="
                      padding: 10px;
                      border-top: 2px solid #dee2e6;
                      background-color: #f8f9fa;
                    "
                  ></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </vs-popup>

    <!-- Resim Popup -->
    <vs-popup
      title="Ürün Resmi"
      :active.sync="popupResim"
      style="z-index: 30000 !important"
    >
      <div style="text-align: center; padding: 1rem">
        <img
          v-if="resimUrl"
          :src="resimUrl"
          alt="Ürün Resmi"
          style="max-width: 100%; max-height: 70vh; border-radius: 0.5rem"
          @error="resimHata = true"
        />
        <div v-if="resimHata" style="padding: 2rem; color: #6c757d">
          Resim yüklenemedi
        </div>
      </div>
    </vs-popup>

    <!-- Red Neden Popup -->
    <vs-popup
      title="Red Nedeni Seçiniz"
      :active.sync="popupRed"
      style="z-index: 25000 !important"
    >
      <div style="padding: 1rem">
        <div
          v-if="redNedenleriYukleniyor"
          style="text-align: center; padding: 2rem"
        >
          <vs-loading />
        </div>
        <div
          v-else-if="redNedenleri.length === 0"
          style="text-align: center; padding: 2rem; color: #6c757d"
        >
          Red nedeni bulunamadı
        </div>
        <div v-else>
          <div style="margin-bottom: 1rem">
            <label
              style="font-weight: 600; margin-bottom: 0.5rem; display: block"
              >Red Nedeni:</label
            >
            <v-select
              v-model="seciliRedNedeni"
              :options="redNedenleri"
              :getOptionLabel="
                (option) => `${option.KOD || ''} - ${option.AD || ''}`
              "
              placeholder="Red nedeni seçiniz..."
              style="width: 100%"
            />
          </div>
          <div
            style="
              display: flex;
              gap: 1rem;
              justify-content: flex-end;
              margin-top: 1.5rem;
            "
          >
            <vs-button color="secondary" @click="popupRed = false">
              İptal
            </vs-button>
            <vs-button
              color="danger"
              :disabled="!seciliRedNedeni"
              @click="redOnayla"
            >
              Red Et
            </vs-button>
          </div>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import vSelect from "vue-select";

export default {
  name: "WebSatisSiparisOnay",
  components: {
    vSelect,
  },
  data() {
    return {
      loading: false,
      evraklar: [],
      aramaMetni: "",
      popupDetay: false,
      selectedEvrak: null,
      detayData: null,
      popupResim: false,
      resimUrl: null,
      resimHata: false,
      popupRed: false,
      redNedenleri: [],
      redNedenleriYukleniyor: false,
      seciliRedNedeni: null,
      detayKolonSira: [
        "KOD",
        "AD",
        "MIKTAR",
        "MF_MIKTAR",
        "BIRIM",
        "BIRIMFIYAT",
        "ESKIBIRIMFIYAT",
        "TOPLAMFIYAT",
        "PRICEUNIT",
        "BEDELSIZ",
        "STOKMIKTAR",
        "BIRIMTALEPTUTARDURUM",
      ],
      detayKolonBasliklar: {
        KOD: "Stok Kodu",
        AD: "Stok Adı",
        MIKTAR: "Miktar",
        MF_MIKTAR: "Mal Fazlası",
        BIRIM: "Birim",
        BIRIMFIYAT: "Birim Fiyat",
        ESKIBIRIMFIYAT: "Eski Birim Fiyat",
        TOPLAMFIYAT: "Tutar",
        PRICEUNIT: "Para Birimi",
        BEDELSIZ: "Bedelsiz",
        STOKMIKTAR: "Stok Miktar",
        MF_MIKTAR_YUZDE: "Mal Fazlası Yüzde",
        BIRIMTALEPTUTARDURUM: "Birim Talep Tutar Durum",
      },
    };
  },
  computed: {
    filtrelenmisEvraklar() {
      if (!this.aramaMetni || this.aramaMetni.trim() === "") {
        return this.evraklar;
      }

      const arama = this.aramaMetni.toLowerCase().trim();
      return this.evraklar.filter((item) => {
        const evrakNo = (item.EVRAKNO || "").toLowerCase();
        const musteriKodu = (item.MUSTERIKODU || "").toLowerCase();
        const musteriAdi = (item.MUSTERIADI || "").toLowerCase();

        return (
          evrakNo.includes(arama) ||
          musteriKodu.includes(arama) ||
          musteriAdi.includes(arama)
        );
      });
    },
    toplamTutar() {
      return this.filtrelenmisEvraklar.reduce(
        (sum, item) => sum + (item.TUTAR || 0),
        0
      );
    },
    detayToplamFiyat() {
      if (!this.detayData || this.detayData.length === 0) return 0;
      return this.detayData.reduce((sum, item) => {
        // Bedelsiz satırları toplamdan çıkar
        if (item.BEDELSIZ === 1 || item.BEDELSIZ === "1") {
          return sum;
        }
        return sum + (parseFloat(item.TOPLAMFIYAT) || 0);
      }, 0);
    },
  },
  mounted() {
    this.getB2BSiparisOnayEvraklari();
  },
  methods: {
    async sendBasicNotify(email, title, description) {
      // Email kontrolü - email yoksa hiç deneme, hata alma
      if (!email || !email.trim()) {
        return;
      }

      try {
        const model = {
          Title: title,
          Description: description,
          Email: email.trim(),
        };

        await this.$http.post("v1/Notify/SendBasicNotify", model);
      } catch (error) {
        console.error("Notify send hatası:", error);
        // Hata olsa bile sessizce devam et, ana işlemi engelleme
      }
    },
    async getB2BSiparisOnayEvraklari() {
      try {
        this.loading = true;
        this.$vs.loading();

        const kriterler = {
          queryKey: "B2BSiparisOnayEvraklari",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          console.log("B2BSiparisOnayEvraklari Data:", data);
          console.log("B2BSiparisOnayEvraklari Response:", response.data);

          this.evraklar = data;
        }

        this.$vs.loading.close();
        this.loading = false;
      } catch (error) {
        console.error("B2BSiparisOnayEvraklari Hata:", error);
        this.$vs.loading.close();
        this.loading = false;
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Veri getirilirken bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    async evrakDetayGoster(evrak) {
      this.selectedEvrak = evrak;
      this.popupDetay = true;

      try {
        this.$vs.loading();

        const kriterler = {
          queryKey: "B2BSiparisOnayEvrakDetay",
          metin1: evrak.EVRAKNO,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          console.log("B2BSiparisOnayEvrakDetay Data:", data);
          console.log("B2BSiparisOnayEvrakDetay Response:", response.data);
          this.detayData = data;
        }

        this.$vs.loading.close();
      } catch (error) {
        console.error("Detay getirme hatası:", error);
        this.$vs.loading.close();
        this.$vs.notify({
          title: "Hata",
          text: "Detay bilgileri getirilirken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    formatNumber(value) {
      if (!value && value !== 0) return "0.00";
      return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
    resimGoster(imageUrl) {
      this.resimUrl = imageUrl;
      this.resimHata = false;
      this.popupResim = true;
    },
    async redPopupAc() {
      this.popupRed = true;
      this.seciliRedNedeni = null;
      this.redNedenleri = [];
      this.redNedenleriYukleniyor = true;

      try {
        const kriterler = {
          queryKey: "B2bOnayIptalNedenleri",
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          const data = JSON.parse(response.data.data.dataJson);
          console.log("B2bOnayIptalNedenleri Data:", data);
          this.redNedenleri = data;
        }

        this.redNedenleriYukleniyor = false;
      } catch (error) {
        console.error("Red nedenleri getirme hatası:", error);
        this.redNedenleriYukleniyor = false;
        this.$vs.notify({
          title: "Hata",
          text: "Red nedenleri getirilirken bir hata oluştu.",
          color: "danger",
          position: "top-center",
        });
      }
    },
    async redOnayla() {
      if (!this.seciliRedNedeni || !this.selectedEvrak) {
        this.$vs.notify({
          title: "Hata",
          text: "Lütfen red nedeni seçiniz.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      try {
        this.$vs.loading();

        const kriterler = {
          queryKey: "B2bSiparisRedUpdate", // TODO: Kullanıcı sorgu adını verecek
          metin1: this.selectedEvrak.EVRAKNO,
          metin2: this.seciliRedNedeni.KOD,
        };

        const response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          kriterler
        );

        if (response.status === 200) {
          // Red işlemi başarılı
          const evrakNo = this.selectedEvrak && this.selectedEvrak.EVRAKNO;
          const email = this.selectedEvrak && this.selectedEvrak.EMAIL;
          const musteriAd = this.selectedEvrak && this.selectedEvrak.MUSTERIADI;

          // Bildirim: iptal (sadece email varsa)
          if (email && email.trim() !== "") {
            await this.sendBasicNotify(
              email,
              "Sipariş İptal",
              `${musteriAd} adlı müşterinin ${evrakNo} nolu siparişiniz iptal edilmiştir.`
            );
          }

          this.$vs.loading.close();

          this.$vs.notify({
            title: "Başarılı",
            text:
              email && email.trim() !== ""
                ? "Evrak reddedildi ve bildirim gönderildi."
                : "Evrak reddedildi.",
            color: "success",
            position: "top-center",
          });

          this.popupRed = false;
          this.popupDetay = false;
          this.seciliRedNedeni = null;

          // Yenile
          await this.getB2BSiparisOnayEvraklari();
        } else {
          this.$vs.loading.close();
        }
      } catch (error) {
        console.error("Red işlemi hatası:", error);
        this.$vs.loading.close();
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.Message) ||
          "Red işlemi sırasında bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
    onayPopupAc() {
      if (!this.selectedEvrak) {
        this.$vs.notify({
          title: "Hata",
          text: "Evrak seçilmedi.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "success",
        title: "Onay",
        text: "Onaylamak istediğinizden emin misiniz?",
        acceptText: "Evet, Onayla",
        cancelText: "İptal",
        accept: async () => {
          await this.onayGonder();
        },
      });
    },
    async onayGonder() {
      try {
        this.$vs.loading();

        const jsonmodel = {
          DATA: [
            {
              EVRAKNO: this.selectedEvrak.EVRAKNO,
              FWID: this.selectedEvrak.FWID,
              ONAYBITTIMI: this.selectedEvrak.ONAYBITTIMI,
            },
          ],
        };

        const jsonconvert = JSON.stringify(jsonmodel);

        const request = {
          FunctionName: "d7kRun",
          MacroName: "D7KSUP007",
          JsonParams: jsonconvert,
          MacroKey: "WorkFlowB2bOnay",
        };

        const response = await this.$http.post("Com/RunMacroWithAuth", request);

        if (response.status === 200) {
          if (response.data.succeeded === false) {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text: response.data.message || "Onay işlemi başarısız oldu.",
              color: "danger",
              position: "top-center",
            });
            return;
          }

          const evrakNo = this.selectedEvrak && this.selectedEvrak.EVRAKNO;
          const email = this.selectedEvrak && this.selectedEvrak.EMAIL;
          const musteriAd = this.selectedEvrak && this.selectedEvrak.MUSTERIADI;

          // Bildirim: onay (sadece email varsa)
          if (email && email.trim() !== "") {
            await this.sendBasicNotify(
              email,
              "Sipariş Onay",
              `${musteriAd} adlı müşterinin ${evrakNo} nolu siparişiniz onaylanmıştır.`
            );
          }

          this.$vs.loading.close();
          this.$vs.notify({
            title: "Başarılı",
            text:
              email && email.trim() !== ""
                ? "Evrak onaylandı ve bildirim gönderildi."
                : "Evrak onaylandı.",
            color: "success",
            position: "top-center",
          });

          this.popupDetay = false;

          // Yenile
          await this.getB2BSiparisOnayEvraklari();
        }
      } catch (error) {
        console.error("Onay işlemi hatası:", error);
        this.$vs.loading.close();
        const errorMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          "Onay işlemi sırasında bir hata oluştu.";
        this.$vs.notify({
          title: "Hata",
          text: errorMessage,
          color: "danger",
          position: "top-center",
        });
      }
    },
  },
};
</script>
