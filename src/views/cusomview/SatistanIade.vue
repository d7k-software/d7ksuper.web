<template>
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button class="w-full" color="danger" @click="temizle()">
         Temizle
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button class="w-full" color="success" @click="iadeOlusturPopup()">
          İade Bilgileri Gir ve Oluştur
        </vs-button>
      </div>
    </div>
    <div class="vx-row mt-4">
      <!-- SOL: Ürün Bul (3/12) -->
      <div class="vx-col w-full lg:w-4/12">
        <vx-card>
          <div class="mb-3">
            <label class="vs-label">Ürün Bul</label>
            <vs-input
              v-model="searchText"
              placeholder="Kod / Ad ile ara"
              @input="onSearchInput"
              class="w-full"
            />
            <small class="text-grey" v-if="searchText && searchText.length < 4">
              En az 4 karakter yazınız
            </small>
          </div>

          <div style="max-height: 60vh; overflow: auto">
            <vs-list>
              <vs-list-item
                v-for="(p, pIdx) in products"
                :key="p.Code"
                :title="p.Name"
                :subtitle="`${p.Code} • ${p.UnitType}`"
                :class="{ 'row-selected': selectedProductIdx === pIdx }"
                @click.native="selectProduct(p, pIdx)"
              />
            </vs-list>
            <div
              v-if="products.length === 0 && searchText.length >= 4"
              class="text-center text-grey text-sm py-4"
            >
              Sonuç bulunamadı
            </div>
          </div>
        </vx-card>
      </div>

      <!-- ORTA: Seçili Ürün (6/12) -->
      <div class="vx-col w-full lg:w-4/12">
        <vx-card title="Seçili Ürün" v-if="selectedProduct">
          <div class="mb-2">
            <strong>Kod:</strong> {{ selectedProduct.Code }}
          </div>
          <div class="mb-2">
            <strong>Ad:</strong> {{ selectedProduct.Name }}
          </div>
          <div class="mb-4">
            <strong>Birim:</strong> {{ selectedProduct.UnitType }}
          </div>
          <!-- Bilgi satırı kaldırıldı; input aşağıda yerleştirildi -->

          <div class="vx-row">
            <!-- Lot No ve Raf Ömrü yan yana -->
            <div class="vx-col w-full lg:w-6/12 pr-2">
              <vs-input
                v-model="editItem.LotNo"
                label="Lot No"
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-6/12 pl-2">
              <vs-input
                v-model.number="editItem.ShelfLife"
                type="number"
                min="0"
                label="Raf Ömrü (Ay)"
                class="w-full"
                @input="handleShelfLife"
                @change="handleShelfLife"
              />
            </div>
          </div>

          <!-- Üretim Tarihi ve SKT yan yana -->
          <div class="vx-row mt-2">
            <div class="vx-col w-full lg:w-6/12 pr-2">
              <vs-input
                v-model="editItem.CreateDate"
                type="date"
                label="Ürt. Tarihi"
                class="w-full"
                @change="handleCreateDate"
                @input="handleCreateDate"
              />
            </div>
            <div class="vx-col w-full lg:w-6/12 pl-2">
              <vs-input
                v-model="editItem.ExpireDate"
                type="date"
                label="SKT"
                class="w-full"
                disabled
              />
            </div>
          </div>

          <div class="vx-row mt-3">
            <div class="vx-col w-full lg:w-6/12 pr-2">
              <vs-input
                v-model.number="editItem.PackageQuantity"
                type="number"
                min="0"
                label="Paket Adedi"
                class="w-full"
              />
            </div>
            <div class="vx-col w-full lg:w-6/12 pl-2">
              <vs-input
                v-model.number="editItem.PackageContentQuantity"
                type="number"
                min="0"
                step="0.001"
                label="İçerik Miktarı"
                class="w-full"
              />
            </div>
          </div>

          <div class="mt-4">
            <vs-button color="success" type="filled" @click="addToList"
              >Satıra Ekle</vs-button
            >
          </div>
        </vx-card>

        <vx-card v-else title="Seçili Ürün">
          <div class="text-grey text-sm">Soldan bir ürün seçiniz.</div>
        </vx-card>
      </div>

      <!-- SAĞ: Okunan/Seçilen Satırlar (3/12) -->
      <div class="vx-col w-full lg:w-4/12">
        <vx-card title="İade Listesi" style="max-height: 60vh; overflow: auto">
          <div v-if="readList.length === 0" class="text-grey text-sm">
            Henüz satır yok.
          </div>
          <div v-else>
            <vx-card
              v-for="(r, idx) in readList"
              :key="idx"
              class="mb-2 cursor-pointer"
              :class="{ 'row-selected': selectedRowIdx === idx }"
              @click.native="selectedRowIdx = idx"
            >
              <div class="flex items-start justify-between">
                <div>
                  <div class="text-base font-semibold">{{ r.NAME }}</div>
                  <div class="text-sm text-grey mt-1">
                    {{ `${r.CODE} • ${r.UNITTYPE}` }}
                  </div>
                  <div class="text-sm mt-1">
                    <span class="mr-2"
                      ><strong>Lot:</strong> {{ r.LOTNO || "-" }}</span
                    >
                    <span class="mr-2"
                      ><strong>Adet:</strong> {{ r.PACKAGEQUANTITY }}</span
                    >
                  </div>
                  <div class="text-sm mt-1">
                    <span class="mr-2"
                      ><strong>Ürt:</strong> {{ r.CREATEDATE }}</span
                    >
                    <span class="mr-2"
                      ><strong>SKT:</strong> {{ r.EXPIREDATE || "-" }}</span
                    >
                  </div>
                </div>
                <div>
                  <vs-button
                    size="small"
                    type="flat"
                    color="danger"
                    icon-pack="feather"
                    icon="icon-trash-2"
                    @click.stop="confirmRemove(idx)"
                  />
                </div>
              </div>
            </vx-card>
          </div>
        </vx-card>
      </div>
    </div>

    <!-- Son Satışlar Popup -->
    <vs-popup title="Geçmiş Satışlar" :active.sync="showLastSalesPopup">
      <div class="vx-row">
        <div class="vx-col w-full">
          <div v-if="lastSales.length === 0" class="text-grey text-sm">
            Kayıt bulunamadı.
          </div>
          <vs-table v-else :data="lastSales" stripe>
            <template slot="thead">
              <vs-th>Tarih</vs-th>
              <vs-th>Lot No</vs-th>
              <vs-th>Miktar</vs-th>
              <vs-th>Birim</vs-th>
              <vs-th>Fiyat</vs-th>
              <vs-th>Para</vs-th>
              <vs-th>Seç</vs-th>
            </template>
            <template slot-scope="{ data }">
              <vs-tr v-for="(tr, i) in data" :key="i">
                <vs-td>{{ formatDate(tr.TARIH) }}</vs-td>
                <vs-td>{{ tr.LOTNUMBER }}</vs-td>
                <vs-td>{{ tr.MIKTAR }}</vs-td>
                <vs-td>{{ tr.BIRIM }}</vs-td>
                <vs-td>{{ tr.OR_FIYAT }}</vs-td>
                <vs-td>{{ tr.PRICEUNIT }}</vs-td>
                <vs-td>
                  <vs-radio v-model="selectedSaleIdx" :vs-value="i"></vs-radio>
                </vs-td>
              </vs-tr>
            </template>
          </vs-table>
        </div>
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            @click="showLastSalesPopup = false"
            class="w-full"
            color="danger"
            >İptal
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button class="w-full" @click="confirmLastSale" color="success"
            >Seç
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <!-- İade Nedeni Popup -->
    <vs-popup title="İade Nedeni" :active.sync="showReasonPopup">
      <div v-if="reasons.length === 0" class="text-grey text-sm">
        Neden listesi yüklenemedi.
      </div>
      <vs-list v-else>
        <vs-list-item
          v-for="r in reasons"
          :key="r.KOD"
          :title="r.AD"
          @click.native="selectedReasonCode = r.KOD"
        >
          <template #avatar>
            <vs-radio v-model="selectedReasonCode" :vs-value="r.KOD"></vs-radio>
          </template>
        </vs-list-item>
      </vs-list>
      <div class="mt-4">
        <vs-input
          v-model="iadeAciklama"
          label="İade Açıklaması"
          class="w-full"
        />
      </div>
      <div class="vx-row mt-4">
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-4/12"></div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button
            class="w-full"
            color="danger"
            @click="showReasonPopup = false"
          >
            İptal
          </vs-button>
        </div>
        <div class="vx-col w-full lg:w-2/12">
          <vs-button class="w-full" color="success" @click="confirmReason">
            Kaydet
          </vs-button>
        </div>
      </div>
    </vs-popup>

    <vs-popup title="İrsaliye Bilgileri" :active.sync="irsaliyePopup">
      <div class="vx-row mt-4">
        <div class="vx-col w-full">
          <vx-card
            title="İrsaliye Bilgileri"
            style="height: 80vh; overflow: auto"
          >
            <div class="vx-row">
              <div class="vx-col w-full">
                <label for="musteri">Müşteri Seçiniz</label>
                <v-select
                  label="AD"
                  name="musteri"
                  placeholder="Müşteri Seçiniz"
                  :options="musteriler"
                  :filterable="false"
                  class="w-full"
                  :getOptionLabel="(musteriler) => musteriler.AD"
                  v-model="irsaliye.customer"
                  @search="musteriAra"
                >
                  <template slot="no-options"> Müşteri Ara.. </template>
                  <template slot="option" slot-scope="option">
                    <div class="d-center">
                      {{ option["KOD"] }} - {{ option["AD"] }}
                    </div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">
                      {{ option["KOD"] }} - {{ option["AD"] }}
                    </div>
                  </template>
                </v-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">Depo Seçiniz</label>
                <vs-select
                  placeholder="Depo Seçiniz"
                  :options="depolar"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.depoKod"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.Code"
                    :text="item.Code + ' - ' + item.Name"
                    v-for="(item, index) in depolar"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <vs-input v-model="irsaliye.irsaliyeNo" label="İrsaliye No"  class="w-full" />
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
              
              <label>İrsaliye Tarihi</label>
          <datepicker
            label="İrsaliye Tarihi"
            v-model="irsaliye.tarih"
            :language="languages.tr"
            :format="format"
            monday-first
          ></datepicker>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="musteri">Cari Seçiniz</label>
                <v-select
                  label="AD"
                  name="musteri"
                  placeholder="Cari Seçiniz"
                  :options="cariler"
                  :filterable="false"
                  class="w-full"
                  :getOptionLabel="(musteriler) => musteriler.AD"
                  v-model="irsaliye.cari"
                  @search="cariAra"
                  @input="adresDegisti()"
                >
                  <template slot="no-options"> Müşteri Ara.. </template>
                  <template slot="option" slot-scope="option">
                    <div class="d-center">
                      {{ option["KOD"] }} - {{ option["AD"] }}
                    </div>
                  </template>
                  <template slot="selected-option" slot-scope="option">
                    <div class="selected d-center">
                      {{ option["KOD"] }} - {{ option["AD"] }}
                    </div>
                  </template>
                </v-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">Sevkiyat Adresi Seçiniz</label>
                <vs-select
                  :disabled="irsaliye.cari == null||irsaliye.cari == ''||seviyatAdresleri.length == 0||seviyatAdresleri == null"
                  placeholder="Sevkiyat Adresi Seçiniz"
                  :options="seviyatAdresleri"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.seviyatAdresi"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in seviyatAdresleri"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">Taşıyıcı Seçiniz</label>
                <vs-select
                  placeholder="Taşıyıcı Seçiniz"
                  :options="tasiyicilar"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.tasiyici"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.Kod"
                    :text="item.Kod + ' - ' + item.Ad"
                    v-for="(item, index) in tasiyicilar"
                  />
                </vs-select>
              </div>
            </div>

            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">Özel Kod Seçiniz</label>
                <vs-select
                  placeholder="Özel Kod Seçiniz"
                  :options="ozelKodlar"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.ozelKod"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.KOD + ' - ' + item.AD"
                    v-for="(item, index) in ozelKodlar"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">Satış Elemanı Seçiniz</label>
                <vs-select
                  placeholder="Satış Elemanı Seçiniz"
                  :options="satisElemanlari"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.satiselemani"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in satisElemanlari"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <label for="depo">İade Sebebi Seçiniz</label>
                <vs-select
                  placeholder="İade Sebebi Seçiniz"
                  :options="sebepler"
                  autocomplete
                  class="w-full"
                  v-model="irsaliye.iadeSebebi"
                >
                  <vs-select-item
                    :key="index"
                    :value="item.KOD"
                    :text="item.AD"
                    v-for="(item, index) in sebepler"
                  />
                </vs-select>
              </div>
            </div>
            <div class="vx-row mt-4">
              <div class="vx-col w-full">
                <vs-input v-model="irsaliye.iadeFaturaNo" label="İade Fatura No"  class="w-full" />
              </div>
            </div>

            <div class="vx-row mt-4">
              <div class="vx-col w-full">
               <vs-button class="w-full" color="success" @click="iadeOlusturSend">İrsaliye Oluştur</vs-button>
              </div>
            </div>
           
          </vx-card>
        </div>
      </div>
    </vs-popup>
  </div>
</template>

<script>
import vSelect from "vue-select";
import * as lang from "vuejs-datepicker/src/locale";
import Datepicker from "vuejs-datepicker";
import moment from "moment";
export default {
  components: {
    "v-select": vSelect,
    Datepicker,
    moment,
  },
  data() {
    return {
      languages: lang,
      format: "dd/MM/yyyy",
      searchText: "",
      products: [],
      selectedProduct: null,
      readList: [],
      editItem: {
        Code: "",
        Name: "",
        UnitType: "",
        LotNo: "",
        CreateDate: "",
        ShelfLife: 0,
        ExpireDate: "",
        PackageQuantity: 0,
        PackageContentQuantity: 0,
        Serino: "",
        OR_FIYAT: null,
        PRICEUNIT: "",
        IADENEDENI: "",
        IADEACIKLA: "",
      },
      _searchDebounce: null,
      showLastSalesPopup: false,
      lastSales: [],
      selectedSaleIdx: -1,
      selectedProductIdx: -1,
      showReasonPopup: false,
      reasons: [],
      selectedReasonCode: "",
      iadeAciklama: "",
      selectedRowIdx: -1,
      musteriler: [],
      depolar: [],
      cariler: [],
      tasiyicilar: [],
      seviyatAdresleri: [],
      ozelKodlar: [],
      sebepler: [],
      satisElemanlari:[],
      irsaliyePopup: false,
      irsaliye: {
        customer: null,
        depoKod: null,
        irsaliyeNo: "",
        tarih: new Date(),
        cari: null,
        tasiyici: null,
        seviyatAdresi: null,
        ozelKod: null,
        iadeSebebi: null,
        iadeFaturaNo: "",
        satiselemani:null
      },
    };
  },
  async created() {
    this.getDepolar();
    this.getTasiyicilar();
    this.getOzelKodlar();
    this.getiadeSebepleri();
    this.getSatisElemanlari();
  },
  methods: {
    async iadeOlusturSend() {
      if (this.irsaliye.customer == null || this.irsaliye.customer == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Müşteri Seçimi Boş Olamaz!"
          });
          return;
      }
      if (this.irsaliye.depoKod == null || this.irsaliye.depoKod == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Depo Seçimi Boş Olamaz!"
          });
          return;
      }
      if (this.irsaliye.irsaliyeNo == null || this.irsaliye.irsaliyeNo == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "İrsaliye No Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.cari == null || this.irsaliye.cari == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Cari Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.tasiyici == null || this.irsaliye.tasiyici == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Taşıyıcı Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.seviyatAdresi == null || this.irsaliye.seviyatAdresi == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Sevkiyat Adresi Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.ozelKod == null || this.irsaliye.ozelKod == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "Özel Kod Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.iadeSebebi == null || this.irsaliye.iadeSebebi == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "İade Sebebi Seçimi Boş Olamaz!"
          });
          return;
        }
        if (this.irsaliye.iadeFaturaNo == null || this.irsaliye.iadeFaturaNo == "")
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "İade Fatura No Seçimi Boş Olamaz!"
          });
          return;
      }
        if (this.readList.length == 0||this.readList == null)
      {  
          this.$vs.notify({
            color: "danger",
            title: "Hata",
            text: "İrsaliye Seçimi Boş Olamaz!"
          });
          return;
        }
      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: `İrsaliye Oluştur`,
        text: "İrsaliye Oluşturmak istediğinizden eminmisiniz.",
        acceptText: "Evet",
        cancelText: "Vazgeç",
        accept: async () => {
          this.$vs.loading();
          const req = [];
          this.readList.forEach((or) => {
            const reqItem = {
              CODE: or.CODE,
              NAME: or.NAME,
              UNITTYPE: or.UNITTYPE,
              PACKAGEQUANTITY: or.PACKAGEQUANTITY,
              PACKAGECONTENTQUANTITY: or.PACKAGECONTENTQUANTITY,
              CREATEDATE: moment(or.CREATEDATE).format("YYYY/MM/DD"),
              EXPIREDATE: moment(or.EXPIREDATE).format("YYYY/MM/DD"),
              LOTNO: or.LOTNO,
              SERINO: or.SERINO,
              OR_FIYAT: or.OR_FIYAT,
              PRICEUNIT: or.PRICEUNIT,
              IADENEDENI: or.IADENEDENI,
              IADEACIKLA: or.IADEACIKLA,
            };
            req.push(reqItem);
          });
          var jsonmodel = {
            CUSTOMERCODE: this.irsaliye.customer.KOD,
            CUSTOMERNAME: this.irsaliye.customer.AD,
            WAREHOUSECODE: this.irsaliye.depoKod,
            IRSALIYENO: this.irsaliye.irsaliyeNo,
            CARIKOD: this.irsaliye.cari.KOD,
            SEVKADRESI: this.irsaliye.seviyatAdresi,
            TASIYICI: this.irsaliye.tasiyici,
            SATISELEMANI: this.irsaliye.satiselemani,
            OZELKOD: this.irsaliye.ozelKod,
            ACIKLAMA: this.irsaliye.iadeSebebi,
            WAYBILLNO: this.irsaliye.iadeFaturaNo,
            WAYBILLDATE: moment(this.irsaliye.tarih).format("YYYY/MM/DD"),
            ITEMS: req,
          };
          var jsonconvert = JSON.stringify(jsonmodel);
          var request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: jsonconvert,
            MacroKey: "SatistanIadeOlustur",
          }; 
          console.log(request);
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
            this.irsaliyePopup = false;
           await this.temizle();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem Hatalı Lütfen Tekrar Deneyiniz !!" + response.message,
              color: "danger",
              position: "top-center",
              time: 6000,
            });
            return;
          }
        })
        .catch((response) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: "İşlem Hatalı Lütfen Tekrar Deneyiniz !" + response.message,
            color: "danger",
            position: "top-center",
          });
        });


        },
      });
     },
    iadeOlusturPopup() {
      console.log(this.readList);
      this.irsaliyePopup = true;
    },
 
    musteriAra(musteriAdi, loading) {
      if (musteriAdi.length >= 4) {
        loading(true);
        this.aramaIcinMusteriGetir(loading, musteriAdi, this);
      }
    },
    aramaIcinMusteriGetir(loading, musteriAdi, vm) {
      const kosullar = {
        metin1: musteriAdi,
        queryKey: "CarikodAdSource",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          vm.musteriler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    cariAra(musteriAdi, loading) {
      if (musteriAdi.length >= 4) {
        loading(true);
        this.aramaIcinCariGetir(loading, musteriAdi, this);
      }
    },
    aramaIcinCariGetir(loading, musteriAdi, vm) {
      const kosullar = {
        metin1: musteriAdi,
        queryKey: "CariHesaplariAdKriterli",
      };
      this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kosullar)
        .then((res) => {
          vm.cariler = JSON.parse(res.data.data.dataJson);
          loading(false);
        });
    },
    async adresDegisti() {
      this.irsaliye.seviyatAdresi = null;
      this.seviyatAdresleri = [];
      this.getSeviyatAdresleri(this.irsaliye.cari.LOGICALREF);
    },
    async getSeviyatAdresleri(kod) {
      this.$vs.loading();
      this.kriterler1 = {
        metin1: kod.toString(),
        queryKey: "FisSevkiyatAdresleriGetir",
      }; 
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(response => {
          if (response.status == 200) {
            this.$vs.loading.close();
            this.seviyatAdresleri = JSON.parse(response.data.data.dataJson);
          }
        })
        .catch(error => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text: error.response.data.Message,
            color: "red",
            position: "top-center"
          });
        });
    },
    async getiadeSebepleri() {
      this.kriterler1 = {
        queryKey: "LogoIadeSebepleri",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.sebepler = JSON.parse(response.data.data.dataJson);
    },
    async getSatisElemanlari() {
      this.kriterler1 = {
        queryKey: "LogoSalesmanCodes",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      this.satisElemanlari = JSON.parse(response.data.data.dataJson);
    },
    async getDepolar() {
      this.kriterler1 = {
        queryKey: "SatistanIadeDepolariGetir",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.depolar = JSON.parse(response.data.data.dataJson);
      }
    },
    async getOzelKodlar() {
      this.kriterler1 = {
        queryKey: "LogoSpecialCodes",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.ozelKodlar = JSON.parse(response.data.data.dataJson);
      }
    },
    async getTasiyicilar() {
      this.kriterler1 = {
        queryKey: "SevkiyatBilgileriTasiyicilar",
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );

      if (response !== null) {
        this.tasiyicilar = JSON.parse(response.data.data.dataJson);
      }
    },
   
    onSearchInput() {
      // Arama başladığında seçili ürün ve formları sıfırla
      this.selectedProduct = null;
      this.selectedProductIdx = -1;
      this.editItem = {
        Code: "",
        Name: "",
        UnitType: "",
        LotNo: "",
        CreateDate: "",
        PackageQuantity: 0,
        PackageContentQuantity: 0,
      };
      this.showLastSalesPopup = false;
      this.lastSales = [];
      this.selectedSaleIdx = -1;
      if (this._searchDebounce) clearTimeout(this._searchDebounce);
      this._searchDebounce = setTimeout(() => {
        if (this.searchText && this.searchText.length >= 4) {
          this.productSearch();
        } else {
          this.products = [];
        }
      }, 350);
    },
    async productSearch() {
      const kriterler = {
        metin1: this.searchText,
        queryKey: "SatistanIadeUrunArama",
      };
      if (this.$vs && this.$vs.loading) this.$vs.loading();
      this.$vs && this.$vs.loading && this.$vs.loading();
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            try {
              var satirlarRaw =
                response.data &&
                response.data.data &&
                response.data.data.dataJson;
              var list = satirlarRaw ? JSON.parse(satirlarRaw) : [];
              this.products = Array.isArray(list) ? list : [];
              if (this.$vs && this.$vs.notify) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "İşlem Başarılı.",
                  color: "success",
                  position: "top-center",
                });
              }
            } catch (err) {
              this.products = [];
            }
          } else {
            this.products = [];
          }
          if (this.$vs && this.$vs.loading) this.$vs.loading.close();
        })
        .catch((error) => {
          this.products = [];
          if (this.$vs && this.$vs.notify) {
            this.$vs.notify({
              title: "Hata",
              text:
                (error.response &&
                  error.response.data &&
                  (error.response.data.Message || error.response.data)) ||
                "Ürün arama başarısız.",
              color: "danger",
              position: "top-center",
            });
          }
          if (this.$vs && this.$vs.loading) this.$vs.loading.close();
        });
    },
    async selectProduct(p, idx) {
      this.selectedProductIdx = typeof idx === "number" ? idx : -1;
      this.selectedProduct = p;
      // Edit formunu hemen hazırla (popup sonucu gelmeden de form bozulmasın)
      this.editItem = {
        Code: p.Code,
        Name: p.Name,
        UnitType: p.UnitType,
        LotNo: "",
        CreateDate: this.formatDateLocal(new Date()),
        ShelfLife: p && p.ShelfLife != null ? Number(p.ShelfLife) : 0,
        ExpireDate: "",
        PackageQuantity: 0,
        PackageContentQuantity: 0,
        Serino: "",
        OR_FIYAT: null,
        PRICEUNIT: "",
        IADENEDENI: "",
        IADEACIKLA: "",
      };
      // Ürt. tarihi ve raf ömrüne göre Lot/SKT üret
      this.handleCreateDate();
      const kriterler = {
        queryKey: "SatisIadeSonSatisGetir",
        metin1: p.Code,
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            try {
              var raw =
                response.data &&
                response.data.data &&
                response.data.data.dataJson;
              var list = raw ? JSON.parse(raw) : [];
              this.lastSales = Array.isArray(list) ? list : [];
              if (this.lastSales.length > 0) {
                this.selectedSaleIdx = -1;
                this.showLastSalesPopup = true;
                console.log(this.lastSales);
              } else {
                this.$vs &&
                  this.$vs.notify &&
                  this.$vs.notify({
                    title: "Bilgi",
                    text: "Son satış bulunamadı.",
                    color: "warning",
                    position: "top-center",
                  });
              }
            } catch (e) {
              this.lastSales = [];
            }
          }
        })
        .catch(() => {
          this.lastSales = [];
          this.$vs &&
            this.$vs.notify &&
            this.$vs.notify({
              title: "Hata",
              text: "Son satışlar getirilirken sorun oluştu.",
              color: "danger",
              position: "top-center",
            });
        })
        .finally(() => {
          this.$vs && this.$vs.loading && this.$vs.loading.close();
        });
    },

    confirmLastSale() {
      if (
        this.selectedSaleIdx < 0 ||
        this.selectedSaleIdx >= this.lastSales.length
      ) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "Lütfen bir satır seçiniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      var sel = this.lastSales[this.selectedSaleIdx];
      console.log(sel);
      this.editItem.LotNo = sel.LOTNUMBER || "";
      this.editItem.CreateDate = this.formatDateLocal(new Date(sel.TARIH));
      this.handleCreateDate();
      this.editItem.OR_FIYAT = sel.OR_FIYAT;
      this.editItem.PRICEUNIT = sel.PRICEUNIT;
      this.showLastSalesPopup = false;
    },
    formatLotDate(lotNo) {
      try {
        if (!lotNo) return null;
        var parts = lotNo.split(".");
        var dayOfYear = parseInt(parts[0]);
        var year = 2000 + parseInt(parts[1]);
        var d = new Date(year, 0, 1);
        d.setDate(d.getDate() + dayOfYear - 1);
        return this.formatDateLocal(d);
      } catch (e) {
        return null;
      }
    },
    formatDateLocal(val) {
      // Returns YYYY-MM-DD in local time without UTC shift
      var d = val instanceof Date ? val : new Date(val);
      if (isNaN(d.getTime())) return "";
      var y = d.getFullYear();
      var m = ("" + (d.getMonth() + 1)).padStart(2, "0");
      var day = ("" + d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    },
    formatDate(val) {
      try {
        if (!val) return "";
        var d = new Date(val);
        if (isNaN(d.getTime())) {
          // ISO değilse 2024-09-01T00:00:00 gibi string olabilir
          var s = ("" + val).split("T")[0];
          return s || "";
        }
        var dd = ("" + d.getDate()).padStart(2, "0");
        var mm = ("" + (d.getMonth() + 1)).padStart(2, "0");
        var yy = d.getFullYear();
        return dd + "." + mm + "." + yy;
      } catch (e) {
        return "";
      }
    },
    handleCreateDate() {
      // editItem.CreateDate -> YYYY-MM-DD
      try {
        if (!this.editItem || !this.editItem.CreateDate) return;
        var d = new Date(this.editItem.CreateDate);
        if (isNaN(d.getTime())) return;
        var start = new Date(d.getFullYear(), 0, 1);
        var diff = Math.floor((d - start) / (1000 * 60 * 60 * 24)) + 1; // 1 Jan = day 1
        var yy = (d.getFullYear() % 100).toString().padStart(2, "0");
        var day = diff.toString().padStart(3, "0");
        this.editItem.LotNo = day + "." + yy;

        // SKT hesapla: raf ömrü ay cinsinden
        var shelf =
          this.editItem && this.editItem.ShelfLife
            ? parseInt(this.editItem.ShelfLife)
            : 0;
        var exp = new Date(d.getTime());
        if (!isNaN(shelf) && shelf > 0) {
          exp.setMonth(exp.getMonth() + shelf);
        }
        // If shelf life is 0, SKT equals CreateDate
        this.editItem.ExpireDate = this.formatDateLocal(exp);
      } catch (e) {}
    },
    handleShelfLife() {
      // Raf ömrü değişince SKT yeniden hesapla
      if (!this.editItem || !this.editItem.CreateDate) return;
      this.handleCreateDate();
    },
    addToList() {
      if (!this.selectedProduct) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "Lütfen ürün seçiniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      if (
        !this.editItem.PackageContentQuantity ||
        this.editItem.PackageContentQuantity <= 0
      ) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "İçerik miktarı giriniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      if (
        !this.editItem.PackageQuantity ||
        this.editItem.PackageQuantity <= 0
      ) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "Paket adedi giriniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      if (!this.editItem.LotNo || !this.editItem.LotNo.trim()) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "Lot no giriniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      this.fetchReasons();
    },
    async fetchReasons() {
      const kriterler = { queryKey: "SatistanIadeNedenleri" };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          if (response.status == 200) {
            try {
              var raw =
                response.data &&
                response.data.data &&
                response.data.data.dataJson;
              var list = raw ? JSON.parse(raw) : [];
              this.reasons = Array.isArray(list)
                ? list.map((x) => ({ KOD: x.KOD, AD: x.AD }))
                : [];
              this.selectedReasonCode = "";
              this.iadeAciklama = "";
              this.showReasonPopup = true;
            } catch (e) {
              this.reasons = [];
              this.showReasonPopup = true;
            }
          }
        })
        .catch(() => {
          this.reasons = [];
          this.showReasonPopup = true;
        });
    },
    confirmReason() {
      if (!this.selectedReasonCode) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "İade nedeni seçiniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      if (!this.iadeAciklama || !this.iadeAciklama.trim()) {
        this.$vs &&
          this.$vs.notify &&
          this.$vs.notify({
            title: "Uyarı",
            text: "Açıklama giriniz.",
            color: "warning",
            position: "top-center",
          });
        return;
      }
      this.editItem.IADENEDENI = this.selectedReasonCode;
      this.editItem.IADEACIKLA = this.iadeAciklama;
      // Son liste modeli map'le
      const row = {
        CODE: this.editItem.Code,
        NAME: this.editItem.Name,
        UNITTYPE: this.editItem.UnitType,
        PACKAGEQUANTITY: this.editItem.PackageQuantity,
        PACKAGECONTENTQUANTITY: this.editItem.PackageContentQuantity,
        CREATEDATE: this.editItem.CreateDate,
        EXPIREDATE: this.editItem.ExpireDate,
        LOTNO: this.editItem.LotNo,
        SERINO: this.editItem.Serino || "",
        OR_FIYAT: this.editItem.OR_FIYAT || 0,
        PRICEUNIT: this.editItem.PRICEUNIT || "",
        IADENEDENI: this.editItem.IADENEDENI,
        IADEACIKLA: this.editItem.IADEACIKLA,
      };
      this.readList.push(row);
      this.showReasonPopup = false;
      this.$vs &&
        this.$vs.notify &&
        this.$vs.notify({
          title: "Başarılı",
          text: "Satır eklendi.",
          color: "success",
          position: "top-center",
        });
      // Seçili ürünü ve formu sıfırla
      this.resetSelectedForm();
    },
    resetSelectedForm() {
      this.selectedProduct = null;
      this.selectedProductIdx = -1;
      this.selectedSaleIdx = -1;
      this.showLastSalesPopup = false;
      this.lastSales = [];
      this.editItem = {
        Code: "",
        Name: "",
        UnitType: "",
        LotNo: "",
        CreateDate: "",
        ShelfLife: 0,
        ExpireDate: "",
        PackageQuantity: 0,
        PackageContentQuantity: 0,
        Serino: "",
        OR_FIYAT: null,
        PRICEUNIT: "",
        IADENEDENI: "",
        IADEACIKLA: "",
      };
    },
    
    removeFromList(idx) {
      this.readList.splice(idx, 1);
    },
    confirmRemove(idx) {
      if (this.$vs && this.$vs.dialog) {
        this.$vs.dialog({
          type: "confirm",
          color: "danger",
          title: "Sil",
          text: "Bu satırı silmek istediğinizden emin misiniz?",
          acceptText: "Evet",
          cancelText: "Hayır",
          accept: () => {
            this.removeFromList(idx);
            this.$vs &&
              this.$vs.notify &&
              this.$vs.notify({
                title: "Silindi",
                text: "Satır silindi.",
                color: "success",
                position: "top-center",
              });
          },
        });
      } else {
        // Fallback
        if (confirm("Satırı silmek istiyor musunuz?")) this.removeFromList(idx);
      }
    },
    temizle() {
      // Tüm modelleri data() içindeki ilk haline geri döndür
      this.searchText = "";
      this.products = [];
      this.selectedProduct = null;
      this.readList = [];
      this.editItem = {
        Code: "",
        Name: "",
        UnitType: "",
        LotNo: "",
        CreateDate: "",
        ShelfLife: 0,
        ExpireDate: "",
        PackageQuantity: 0,
        PackageContentQuantity: 0,
        Serino: "",
        OR_FIYAT: null,
        PRICEUNIT: "",
        IADENEDENI: "",
        IADEACIKLA: "",
      };
      this._searchDebounce = null;
      this.showLastSalesPopup = false;
      this.lastSales = [];
      this.selectedSaleIdx = -1;
      this.showReasonPopup = false;
      this.reasons = [];
      this.selectedReasonCode = "";
      this.iadeAciklama = "";
      this.selectedRowIdx = -1;
      this.selectedProductIdx = -1;

      this.irsaliye = {
        customer: null,
        depoKod: null,
        irsaliyeNo: "",
        tarih: new Date(),
        cari: null,
        tasiyici: null,
        seviyatAdresi: null,
        ozelKod: null,
        iadeSebebi: null,
        iadeFaturaNo:""
      };
    },
     
  },

};
</script>

<style>
.row-selected {
  background: #fff3cd; /* warning soft */
  border-left: 4px solid #f59e0b; /* amber-500 */
  transition: background 0.2s ease;
}
.row-selected .vs-list--item {
  font-weight: 600;
}
.vs-list--item:hover {
  background: rgba(245, 158, 11, 0.1);
}
</style>
