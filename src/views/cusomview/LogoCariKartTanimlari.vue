<template>
  <div class="vx-row" style="margin: 0 -8px">
    <div class="vx-col w-full lg:w-1/2" style="padding: 8px">
      <div
        style="
          background: #ffffff;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
          border: 1px solid #ececf3;
          box-sizing: border-box;
          height: 100%;
        "
      >
        <div class="vx-row" style="margin: 0 -8px">
          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Cari Kod</label>
            <vs-input v-model="form.KOD" class="w-full" disabled />
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Adı</label>
            <vs-input v-model="form.AD" class="w-full" />
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Ülke</label>
            <vs-select
              v-model="form.ULKELOGICALREF"
              class="w-full"
              placeholder="Ülke Seçiniz"
              autocomplete
              @input="onUlkeChange"
            >
              <vs-select-item
                v-for="item in ulkeList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">İl</label>
            <vs-select
              v-model="form.SEHIRLOGICALREF"
              class="w-full"
              placeholder="İl Seçiniz"
              autocomplete
              @input="onIlChange"
            >
              <vs-select-item
                v-for="item in ilList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">İlçe</label>
            <vs-select
              v-model="form.ILCELOGICALREF"
              class="w-full"
              placeholder="İlçe Seçiniz"
              autocomplete
              @input="onIlceChange"
            >
              <vs-select-item
                v-for="item in ilceList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Mahalle</label>
            <vs-select
              v-model="form.SOKAKLOGICALREF"
              class="w-full"
              placeholder="Mahalle Seçiniz"
              autocomplete
              @input="onMahalleChange"
            >
              <vs-select-item
                v-for="item in mahalleList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full" style="padding: 8px">
            <label :style="labelStyle">Açık Adres</label>
            <vs-input v-model="form.ADRES" class="w-full" />
          </div>

          <div class="vx-col w-full" style="padding: 8px">
            <label :style="labelStyle">E-Posta</label>
            <vs-input v-model="form.EMAIL" class="w-full" />
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Faks</label>
            <vs-input
              v-model="form.TELEFON2AD"
              class="w-full"
              placeholder="Faks No"
            />
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Telefon</label>
            <vs-input
              v-model="form.TELEFON1AD"
              class="w-full"
              placeholder="Telefon No"
            />
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Ödeme Planı</label>
            <vs-select
              v-model="form.ODEMEPLANILOGICALREF"
              class="w-full"
              placeholder="Ödeme Planı Seçiniz"
              autocomplete
              @input="onOdemePlaniChange"
            >
              <vs-select-item
                v-for="item in odemePlaniList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Döviz Türü</label>
            <vs-select
              v-model="form.DOVIZTURUKOD"
              class="w-full"
              placeholder="Döviz Türü Seçiniz"
              autocomplete
              @input="onDovizTuruChange"
            >
              <vs-select-item
                v-for="item in dovizTuruList"
                :key="item.KOD"
                :value="item.KOD"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Ana Sektör</label>
            <vs-select
              v-model="form.ANASEKTORLOGICALREF"
              class="w-full"
              placeholder="Ana Sektör Seçiniz"
              autocomplete
              @input="onAnaSektorChange"
            >
              <vs-select-item
                v-for="item in anaSektorList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full md:w-1/2" style="padding: 8px">
            <label :style="labelStyle">Alt Sektör</label>
            <vs-select
              v-model="form.ALTSEKTORLOGICALREF"
              class="w-full"
              placeholder="Alt Sektör Seçiniz"
              autocomplete
              @input="onAltSektorChange"
            >
              <vs-select-item
                v-for="item in altSektorList"
                :key="item.LOGICALREF"
                :value="item.LOGICALREF"
                :text="item.AD"
              />
            </vs-select>
          </div>

          <div class="vx-col w-full" style="padding: 8px">
            <div
              style="
                display: flex;
                gap: 10px;
                margin-top: 10px;
                flex-wrap: wrap;
              "
            >
              <vs-button color="success" type="filled" @click="Kaydet">
                {{ form.LOGICALREF ? "Güncelle" : "Kaydet" }}
              </vs-button>

              <vs-button color="danger" type="border" @click="Sil">
                Sil
              </vs-button>

              <vs-button color="warning" type="line" @click="Temizle">
                Temizle
              </vs-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="vx-col w-full lg:w-1/2" style="padding: 8px">
      <div
        style="
          background: #ffffff;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.06);
          border: 1px solid #ececf3;
          box-sizing: border-box;
          height: 100%;
        "
      >
        <DxDataGrid
          :data-source="gridData"
          :show-borders="false"
          :show-row-lines="true"
          :show-column-lines="false"
          :hover-state-enabled="true"
          :row-alternation-enabled="true"
          key-expr="LOGICALREF"
          height="650"
          @row-click="onRowClick"
        >
          <DxSearchPanel
            :visible="true"
            :width="250"
            placeholder="Cari ara..."
          />
          <DxSelection mode="single" />
          <DxPaging :page-size="10" />
          <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="[10, 20, 50]"
            :show-info="true"
            :show-navigation-buttons="true"
          />
          <DxScrolling mode="standard" />
          <DxHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />

          <DxColumn
            data-field="KOD"
            caption="Cari Kod"
            :min-width="120"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="AD"
            caption="Adı"
            :min-width="160"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="ULKEAD"
            caption="Ülke"
            :min-width="100"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="SEHIRAD"
            caption="İl"
            :min-width="100"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="ILCEAD"
            caption="İlçe"
            :min-width="100"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="EMAIL"
            caption="E-Posta"
            :min-width="180"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="FAKS_GOSTERIM"
            caption="Faks"
            :min-width="150"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="TELEFON_GOSTERIM"
            caption="Telefon"
            :min-width="150"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="ODEMEPLANAD"
            caption="Ödeme Planı"
            :min-width="140"
            css-class="ColumnsAutomatic"
          />
          <DxColumn
            data-field="DOVIZTURUAD"
            caption="Döviz Türü"
            :min-width="120"
            css-class="ColumnsAutomatic"
          />

          <DxColumn
            caption="İşlem"
            alignment="center"
            :width="120"
            cell-template="islemTemplate"
          />
          <template #islemTemplate="{ data }">
            <div style="text-align: center">
              <vs-button
                color="primary"
                type="filled"
                size="small"
                @click.stop="Duzenle(data.data._raw)"
              >
                Düzenle
              </vs-button>
            </div>
          </template>
        </DxDataGrid>
      </div>
    </div>
  </div>
</template>

<script>
import DxDataGrid, {
  DxColumn,
  DxSearchPanel,
  DxSelection,
  DxPaging,
  DxPager,
  DxScrolling,
  DxHeaderFilter,
  DxFilterRow,
} from "devextreme-vue/data-grid";

export default {
  name: "LogoCariKartTanimlari",
  components: {
    DxDataGrid,
    DxColumn,
    DxSearchPanel,
    DxSelection,
    DxPaging,
    DxPager,
    DxScrolling,
    DxHeaderFilter,
    DxFilterRow,
  },
  data() {
    return {
      cariList: [],
      form: {
        LOGICALREF: null,
        CARI_TURU: "",
        KOD: "",
        AD: "",
        ADRES: "",
        EMAIL: "",
        TELEFON1AD: "",
        TELEFON2AD: "",
        ULKEKOD: "",
        ULKEAD: "",
        ULKELOGICALREF: "",
        SEHIRKOD: "",
        SEHIRAD: "",
        SEHIRLOGICALREF: "",
        ILCEKOD: "",
        ILCEAD: "",
        ILCELOGICALREF: "",
        SOKAKKOD: "",
        SOKAKAD: "",
        SOKAKLOGICALREF: "",
        ODEMEPLANILOGICALREF: "",
        ODEMEPLANKOD: "",
        ODEMEPLANAD: "",
        DOVIZTURUKOD: "",
        DOVIZTURUAD: "",
        ANASEKTORKOD: "",
        ANASEKTORAD: "",
        ANASEKTORLOGICALREF: "",
        ALTSEKTORKOD: "",
        ALTSEKTORAD: "",
        ALTSEKTORLOGICALREF: "",
      },
      ulkeList: [],
      ilList: [],
      ilceList: [],
      mahalleList: [],
      odemePlaniList: [],
      dovizTuruList: [],
      anaSektorList: [],
      altSektorList: [],
    };
  },

  computed: {
    labelStyle() {
      return {
        display: "block",
        marginBottom: "6px",
        fontSize: "13px",
        fontWeight: "600",
        color: "#5c6470",
      };
    },

    gridData() {
      return this.cariList.map((item) => {
        return {
          ...item,
          TELEFON_GOSTERIM: item.TELEFON1AD || "",
          FAKS_GOSTERIM: item.TELEFON2AD || "",
          _raw: item,
        };
      });
    },
  },

  async mounted() {
    await this.ulkeleriGetir();
    await this.odemePlanlariGetir();
    await this.dovizTurleriGetir();
    await this.anaSektorleriGetir();
    await this.cariKartlariGetir();
  },

  methods: {
    async cariKartlariGetir() {
      const kriterler = { queryKey: "LogoCariKartlariGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.cariList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.cariList = [];
          this.notifyError("Cari kart listesi alınamadı.");
        });
    },

    async ulkeleriGetir() {
      const kriterler = { queryKey: "LogoUlkelerGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then(async (response) => {
          this.ulkeList = JSON.parse(response.data.data.dataJson || "[]");

          const secilenUlke = this.ulkeList.find(
            (x) => Number(x.LOGICALREF) === 179
          );

          this.form.ULKELOGICALREF = secilenUlke ? secilenUlke.LOGICALREF : "";
          this.form.ULKEKOD = secilenUlke ? secilenUlke.KOD : "";
          this.form.ULKEAD = secilenUlke ? secilenUlke.AD : "";

          await this.illeriGetir(this.form.ULKELOGICALREF);
        })
        .catch(() => {
          this.ulkeList = [];
          this.notifyError("Ülke listesi alınamadı.");
        });
    },

    async illeriGetir(ulkeLogicalRef) {
      const kriterler = {
        queryKey: "LogoIllerGetir",
        metin1: ulkeLogicalRef != null ? String(ulkeLogicalRef) : "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.ilList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.ilList = [];
          this.notifyError("İl listesi alınamadı.");
        });
    },

    async ilceleriGetir(ilLogicalRef) {
      const kriterler = {
        queryKey: "LogoIlcelerGetir",
        metin1: ilLogicalRef != null ? String(ilLogicalRef) : "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.ilceList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.ilceList = [];
          this.notifyError("İlçe listesi alınamadı.");
        });
    },

    async mahalleleriGetir(ilceLogicalRef) {
      const kriterler = {
        queryKey: "LogoMahallelerGetir",
        metin1: ilceLogicalRef != null ? String(ilceLogicalRef) : "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.mahalleList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.mahalleList = [];
          this.notifyError("Mahalle listesi alınamadı.");
        });
    },

    async odemePlanlariGetir() {
      const kriterler = { queryKey: "LogoOdemePlanlariGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.odemePlaniList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.odemePlaniList = [];
          this.notifyError("Ödeme planları alınamadı.");
        });
    },

    async dovizTurleriGetir() {
      const kriterler = { queryKey: "LogoParaBirimleriGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.dovizTuruList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.dovizTuruList = [];
          this.notifyError("Döviz türleri alınamadı.");
        });
    },

    async anaSektorleriGetir() {
      const kriterler = { queryKey: "LogoAnaSektorleriGetir" };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.anaSektorList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.anaSektorList = [];
          this.notifyError("Ana sektör listesi alınamadı.");
        });
    },

    async altSektorleriGetir(anaSektorLogicalRef) {
      const kriterler = {
        queryKey: "LogoAltSektorleriGetir",
        metin1: anaSektorLogicalRef != null ? String(anaSektorLogicalRef) : "",
      };

      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", kriterler)
        .then((response) => {
          this.altSektorList = JSON.parse(response.data.data.dataJson || "[]");
        })
        .catch(() => {
          this.altSektorList = [];
          this.notifyError("Alt sektör listesi alınamadı.");
        });
    },

    onUlkeChange(value) {
      const secilen = this.ulkeList.find((x) => x.LOGICALREF == value);

      this.form.ULKELOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.ULKEKOD = secilen ? secilen.KOD : "";
      this.form.ULKEAD = secilen ? secilen.AD : "";

      this.form.SEHIRLOGICALREF = "";
      this.form.SEHIRKOD = "";
      this.form.SEHIRAD = "";

      this.form.ILCELOGICALREF = "";
      this.form.ILCEKOD = "";
      this.form.ILCEAD = "";

      this.form.SOKAKLOGICALREF = "";
      this.form.SOKAKKOD = "";
      this.form.SOKAKAD = "";

      this.ilList = [];
      this.ilceList = [];
      this.mahalleList = [];

      if (this.form.ULKELOGICALREF) {
        this.illeriGetir(this.form.ULKELOGICALREF);
      }
    },

    onIlChange(value) {
      const secilen = this.ilList.find((x) => x.LOGICALREF == value);

      this.form.SEHIRLOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.SEHIRKOD = secilen ? secilen.KOD : "";
      this.form.SEHIRAD = secilen ? secilen.AD : "";

      this.form.ILCELOGICALREF = "";
      this.form.ILCEKOD = "";
      this.form.ILCEAD = "";

      this.form.SOKAKLOGICALREF = "";
      this.form.SOKAKKOD = "";
      this.form.SOKAKAD = "";

      this.ilceList = [];
      this.mahalleList = [];

      if (this.form.SEHIRLOGICALREF) {
        this.ilceleriGetir(this.form.SEHIRLOGICALREF);
      }
    },

    onIlceChange(value) {
      const secilen = this.ilceList.find((x) => x.LOGICALREF == value);

      this.form.ILCELOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.ILCEKOD = secilen ? secilen.KOD : "";
      this.form.ILCEAD = secilen ? secilen.AD : "";

      this.form.SOKAKLOGICALREF = "";
      this.form.SOKAKKOD = "";
      this.form.SOKAKAD = "";

      this.mahalleList = [];

      if (this.form.ILCELOGICALREF) {
        this.mahalleleriGetir(this.form.ILCELOGICALREF);
      }
    },

    onMahalleChange(value) {
      const secilen = this.mahalleList.find((x) => x.LOGICALREF == value);

      this.form.SOKAKLOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.SOKAKKOD = secilen ? secilen.KOD : "";
      this.form.SOKAKAD = secilen ? secilen.AD : "";
    },

    onOdemePlaniChange(value) {
      const secilen = this.odemePlaniList.find((x) => x.LOGICALREF == value);

      this.form.ODEMEPLANILOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.ODEMEPLANKOD = secilen ? secilen.KOD : "";
      this.form.ODEMEPLANAD = secilen ? secilen.AD : "";
    },

    onDovizTuruChange(value) {
      const secilen = this.dovizTuruList.find(
        (x) => String(x.KOD) == String(value)
      );

      this.form.DOVIZTURUKOD = secilen ? secilen.KOD : "";
      this.form.DOVIZTURUAD = secilen ? secilen.AD : "";
    },

    onAnaSektorChange(value) {
      const secilen = this.anaSektorList.find((x) => x.LOGICALREF == value);

      this.form.ANASEKTORLOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.ANASEKTORKOD = secilen ? secilen.KOD : "";
      this.form.ANASEKTORAD = secilen ? secilen.AD : "";

      this.form.ALTSEKTORLOGICALREF = "";
      this.form.ALTSEKTORKOD = "";
      this.form.ALTSEKTORAD = "";
      this.altSektorList = [];

      if (this.form.ANASEKTORLOGICALREF) {
        this.altSektorleriGetir(this.form.ANASEKTORLOGICALREF);
      }
    },

    onAltSektorChange(value) {
      const secilen = this.altSektorList.find((x) => x.LOGICALREF == value);

      this.form.ALTSEKTORLOGICALREF = secilen ? secilen.LOGICALREF : "";
      this.form.ALTSEKTORKOD = secilen ? secilen.KOD : "";
      this.form.ALTSEKTORAD = secilen ? secilen.AD : "";
    },

    async onRowClick(e) {
      if (e && e.data && e.data._raw) {
        await this.Duzenle(e.data._raw);
      }
    },

    validateForm() {
      if (!this.form.AD) {
        this.notifyError("Lütfen Cari Adı giriniz.");
        return false;
      }
      return true;
    },

    async Kaydet() {
      if (!this.validateForm()) {
        return;
      }

      const sendModel = {
        LOGICALREF: this.form.LOGICALREF || 0,
        KOD: this.form.KOD || "",
        AD: this.form.AD || "",
        ADRES: this.form.ADRES || "",
        EMAIL: this.form.EMAIL || "",
        TELEFON1AD: this.form.TELEFON1AD || "",
        TELEFON2AD: this.form.TELEFON2AD || "",
        ULKEKOD: this.form.ULKEKOD || "",
        ULKEAD: this.form.ULKEAD || "",
        ULKELOGICALREF: this.form.ULKELOGICALREF || "",
        SEHIRKOD: this.form.SEHIRKOD || "",
        SEHIRAD: this.form.SEHIRAD || "",
        SEHIRLOGICALREF: this.form.SEHIRLOGICALREF || "",
        ILCEKOD: this.form.ILCEKOD || "",
        ILCEAD: this.form.ILCEAD || "",
        ILCELOGICALREF: this.form.ILCELOGICALREF || "",
        SOKAKKOD: this.form.SOKAKKOD || "",
        SOKAKAD: this.form.SOKAKAD || "",
        SOKAKLOGICALREF: this.form.SOKAKLOGICALREF || "",
        ODEMEPLANILOGICALREF: this.form.ODEMEPLANILOGICALREF || "",
        ODEMEPLANKOD: this.form.ODEMEPLANKOD || "",
        ODEMEPLANAD: this.form.ODEMEPLANAD || "",
        DOVIZTURUKOD: this.form.DOVIZTURUKOD || "",
        DOVIZTURUAD: this.form.DOVIZTURUAD || "",
        ANASEKTORKOD: this.form.ANASEKTORKOD || "",
        ANASEKTORAD: this.form.ANASEKTORAD || "",
        ANASEKTORLOGICALREF: this.form.ANASEKTORLOGICALREF || "",
        ALTSEKTORKOD: this.form.ALTSEKTORKOD || "",
        ALTSEKTORAD: this.form.ALTSEKTORAD || "",
        ALTSEKTORLOGICALREF: this.form.ALTSEKTORLOGICALREF || "",
      };

      this.$vs.loading();
      console.log("Gönderilen Model:", sendModel);
      const request = {
        FunctionName: "d7kRun",
        MacroName: "D7KSUP007",
        JsonParams: JSON.stringify(sendModel),
        MacroKey: "LogoCariKartOlustur",
      };

      await this.$http
        .post("Com/RunMacroWithAuth", request)
        .then(async (response0) => {
          const response = JSON.parse(response0.data.data);

          if (response.result == true) {
            this.$vs.notify({
              title: "Başarılı",
              text: this.form.LOGICALREF
                ? "Cari kart başarıyla güncellendi."
                : "Cari kart başarıyla kaydedildi.",
              color: "success",
              position: "top-center",
            });

            await this.cariKartlariGetir();

            if (response.data) {
              const bulunanKayit = this.cariList.find(
                (x) =>
                  String(x.LOGICALREF) === String(response.data) ||
                  String(x.KOD) === String(this.form.KOD)
              );

              if (bulunanKayit) {
                await this.Duzenle(bulunanKayit);
              }
            }

            this.$vs.loading.close();
          } else {
            this.$vs.loading.close();
            this.$vs.notify({
              title: "Hata",
              text:
                "İşlem hatalı, lütfen tekrar deneyiniz! " +
                (response.message || ""),
              color: "danger",
              position: "top-center",
            });
          }
        })
        .catch((error) => {
          this.$vs.loading.close();
          this.$vs.notify({
            title: "Hata",
            text:
              "İşlem sırasında hata oluştu! " +
              ((error &&
                error.response &&
                error.response.data &&
                error.response.data.message) ||
                error.message ||
                ""),
            color: "danger",
            position: "top-center",
          });
        });
    },

    async Duzenle(item) {
      this.form = {
        LOGICALREF: item.LOGICALREF || null,
        CARI_TURU: item.CARI_TURU || "",
        KOD: item.KOD || "",
        AD: item.AD || "",
        ADRES: item.ADRES || "",
        EMAIL: item.EMAIL || "",
        TELEFON1AD: item.TELEFON1AD || "",
        TELEFON2AD: item.TELEFON2AD || "",
        ULKEKOD: item.ULKEKOD || "",
        ULKEAD: item.ULKEAD || "",
        ULKELOGICALREF: "",
        SEHIRKOD: item.SEHIRKOD || "",
        SEHIRAD: item.SEHIRAD || "",
        SEHIRLOGICALREF: "",
        ILCEKOD: item.ILCEKOD || "",
        ILCEAD: item.ILCEAD || "",
        ILCELOGICALREF: "",
        SOKAKKOD: item.SOKAKKOD || "",
        SOKAKAD: item.SOKAKAD || "",
        SOKAKLOGICALREF: "",
        ODEMEPLANILOGICALREF: item.ODEMEPLANILOGICALREF || "",
        ODEMEPLANKOD: item.ODEMEPLANKOD || "",
        ODEMEPLANAD: item.ODEMEPLANAD || "",
        DOVIZTURUKOD: item.DOVIZTURUKOD || "",
        DOVIZTURUAD: item.DOVIZTURUAD || "",
        ANASEKTORKOD: item.ANASEKTORKOD || "",
        ANASEKTORAD: item.ANASEKTORAD || "",
        ANASEKTORLOGICALREF: item.ANASEKTORLOGICALREF || "",
        ALTSEKTORKOD: item.ALTSEKTORKOD || "",
        ALTSEKTORAD: item.ALTSEKTORAD || "",
        ALTSEKTORLOGICALREF: item.ALTSEKTORLOGICALREF || "",
      };

      this.form.ULKELOGICALREF = this.getLogicalRefByKod(
        this.ulkeList,
        this.form.ULKEKOD
      );

      this.ilList = [];
      this.ilceList = [];
      this.mahalleList = [];
      this.altSektorList = [];

      if (this.form.ULKELOGICALREF) {
        await this.illeriGetir(this.form.ULKELOGICALREF);
        this.form.SEHIRLOGICALREF = this.getLogicalRefByKod(
          this.ilList,
          this.form.SEHIRKOD
        );
      }

      if (this.form.SEHIRLOGICALREF) {
        await this.ilceleriGetir(this.form.SEHIRLOGICALREF);
        this.form.ILCELOGICALREF = this.getLogicalRefByKod(
          this.ilceList,
          this.form.ILCEKOD
        );
      }

      if (this.form.ILCELOGICALREF) {
        await this.mahalleleriGetir(this.form.ILCELOGICALREF);
        this.form.SOKAKLOGICALREF = this.getLogicalRefByKod(
          this.mahalleList,
          this.form.SOKAKKOD
        );
      }

      if (this.form.ANASEKTORLOGICALREF) {
        await this.altSektorleriGetir(this.form.ANASEKTORLOGICALREF);
      }

      if (this.form.DOVIZTURUKOD && !this.form.DOVIZTURUAD) {
        const secilenDoviz = this.dovizTuruList.find(
          (x) => String(x.KOD) === String(this.form.DOVIZTURUKOD)
        );
        if (secilenDoviz) {
          this.form.DOVIZTURUAD = secilenDoviz.AD;
        }
      }
    },

    async Sil() {
      if (!this.form.LOGICALREF && !this.form.KOD) {
        this.$vs.notify({
          title: "Hata",
          text: "Silinecek cari kayıt seçilmedi.",
          color: "danger",
          position: "top-center",
        });
        return;
      }

      this.$vs.dialog({
        type: "confirm",
        color: "danger",
        title: "Cari Kart Sil",
        text:
          (this.form.KOD || "") +
          " kodlu cari kartı silmek istediğinizden emin misiniz?",
        acceptText: "Sil",
        cancelText: "Vazgeç",
        accept: async () => {
          const kriterler = {
            EvrakTuru: "LogoCariKartTanimlari",
            DocNo: this.form.KOD || "",
            LogicalRef: this.form.LOGICALREF || 0,
          };

          const request = {
            FunctionName: "d7kRun",
            MacroName: "D7KSUP007",
            JsonParams: JSON.stringify(kriterler),
            MacroKey: "LogoEvrakSil",
          };

          this.$vs.loading();

          await this.$http
            .post("Com/RunMacroWithAuth", request)
            .then(async (response0) => {
              const response = JSON.parse(response0.data.data);

              if (response.result == true) {
                this.$vs.notify({
                  title: "Başarılı",
                  text: "Cari kart başarıyla silindi.",
                  color: "success",
                  position: "top-center",
                });

                await this.cariKartlariGetir();
                await this.Temizle();
                this.$vs.loading.close();
              } else {
                this.$vs.loading.close();
                this.$vs.notify({
                  title: "Hata",
                  text:
                    "Silme işlemi başarısız. " +
                    (response.message || "Lütfen tekrar deneyiniz."),
                  color: "danger",
                  position: "top-center",
                });
              }
            })
            .catch((error) => {
              this.$vs.loading.close();
              this.$vs.notify({
                title: "Hata",
                text:
                  "Silme işlemi sırasında hata oluştu. " +
                  ((error &&
                    error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                    error.message ||
                    ""),
                color: "danger",
                position: "top-center",
              });
            });
        },
      });
    },

    async Temizle() {
      this.form = {
        LOGICALREF: null,
        CARI_TURU: "",
        KOD: "",
        AD: "",
        ADRES: "",
        EMAIL: "",
        TELEFON1AD: "",
        TELEFON2AD: "",
        ULKEKOD: "",
        ULKEAD: "",
        ULKELOGICALREF: "",
        SEHIRKOD: "",
        SEHIRAD: "",
        SEHIRLOGICALREF: "",
        ILCEKOD: "",
        ILCEAD: "",
        ILCELOGICALREF: "",
        SOKAKKOD: "",
        SOKAKAD: "",
        SOKAKLOGICALREF: "",
        ODEMEPLANILOGICALREF: "",
        ODEMEPLANKOD: "",
        ODEMEPLANAD: "",
        DOVIZTURUKOD: "",
        DOVIZTURUAD: "",
        ANASEKTORKOD: "",
        ANASEKTORAD: "",
        ANASEKTORLOGICALREF: "",
        ALTSEKTORKOD: "",
        ALTSEKTORAD: "",
        ALTSEKTORLOGICALREF: "",
      };

      this.ilList = [];
      this.ilceList = [];
      this.mahalleList = [];
      this.altSektorList = [];

      const secilenUlke = this.ulkeList.find(
        (x) => Number(x.LOGICALREF) === 179
      );

      this.form.ULKELOGICALREF = secilenUlke ? secilenUlke.LOGICALREF : "";
      this.form.ULKEKOD = secilenUlke ? secilenUlke.KOD : "";
      this.form.ULKEAD = secilenUlke ? secilenUlke.AD : "";

      if (this.form.ULKELOGICALREF) {
        await this.illeriGetir(this.form.ULKELOGICALREF);
      }
    },

    getLogicalRefByKod(list, kod) {
      if (!kod) return "";
      const found = (list || []).find((x) => x.KOD == kod);
      return found ? found.LOGICALREF : "";
    },

    notifySuccess(text) {
      if (this.$vs && this.$vs.notify) {
        this.$vs.notify({
          title: "Başarılı",
          text,
          color: "success",
          position: "top-center",
        });
      }
    },

    notifyError(text) {
      if (this.$vs && this.$vs.notify) {
        this.$vs.notify({
          title: "Hata",
          text,
          color: "danger",
          position: "top-center",
        });
      }
    },
  },
};
</script>
