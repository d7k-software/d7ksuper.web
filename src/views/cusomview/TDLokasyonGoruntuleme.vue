<template>
  <div id="profile-page">
    <div class="vx-row">
      <div class="vx-col w-full lg:w-10/12">
        <div class="vx-col w-full">
          <span>Depo Seçim</span>
        </div>
        <vs-select
          placeholder="Depo Seçiniz"
          :options="depolar"
          autocomplete
          class="selectExample"
          v-model="depoSecim"
          width="25%"
        >
          <vs-select-item
            :key="index"
            :value="item.Id"
            :text="item.Id + ' - ' + item.Name"
            v-for="(item, index) in depolar"
          />
        </vs-select>
      </div>

      <div
        class="vx-col w-full lg:w-2/12"
        style="height: 100%; float: right !important"
      >
        <vs-button
          color="success"
          icon="icon-print"
          icon-pack="feather"
          class="w-full"
          style="height: 100%; float: right !important"
          @click="listele"
        >
          Listele
        </vs-button>
      </div>

      <div class="vx-row" style="width: 100%; margin: 0px; margin-top: 1%">
        <div class="vx-col w-full lg:w-full" ref="canvasim"></div>
      </div>

      <div class="vx-row" style="width: 100%; margin: 0px; margin-top: 1%">
        <div class="vx-col w-full lg:w-full">
          <DxDataGrid
            id="gridContainer"
            :data-source="gorselLokasyonlar"
            :show-borders="true"
            :remote-operations="false"
            :column-min-width="50"
            :show-row-lines="true"
            :word-wrap-enabled="true"
          >
            <DxHeaderFilter :visible="true" />
            <DxFilterRow :visible="true" />
            <DxFilterPanel :visible="true" />
            <DxPaging :page-size="20" />
            <DxPager
              :show-page-size-selector="true"
              allowed-page-sizes="10"
              :show-info="true"
            />
            <DxGrouping :auto-expand-all="true" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxEditing
              :allow-updating="false"
              :allow-adding="false"
              mode="cell"
              :allow-deleting="false"
              :use-icons="true"
            />

            <DxColumn data-field="ID" caption="ID" :visible="false" />

            <DxColumn
              data-field="holKodu"
              caption="Lokasyon 1"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="siraKodu"
              caption="Lokasyon 2"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="katKodu"
              caption="Lokasyon 3"
              :allow-editing="false"
              :visible="true"
            />
            <DxColumn
              data-field="durum"
              caption="Durum"
              :allow-editing="false"
              :visible="true"
            />
          </DxDataGrid>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxDataGrid,
  DxColumn,
  DxSummary,
  DxTotalItem,
  DxExport,
  DxSelection,
  DxGroupPanel,
  DxGrouping,
  DxFilterRow,
  DxLoadPanel,
  DxMasterDetail,
  DxColumnFixing,
  DxStateStoring,
  DxHeaderFilter,
  DxFilterPanel,
  DxColumnChooser,
  DxPager,
  DxForm,
  DxPaging,
  DxScrolling,
  DxEditing,
  DxFormat,
  DxLookup,
  DxToolbar,
  DxItem,
} from "devextreme-vue/data-grid";
import {
  VglRenderer,
  VglScene,
  VglPerspectiveCamera,
  VglOrthographicCamera,
  VglMesh,
  VglAmbient,
  VglBoxGeometry,
  VglMeshStandardMaterial,
  VglAmbientLight,
  VglDirectionalLight,
  VglTextGeometry,
} from "vue-gl";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import notify from "devextreme/ui/notify";
export default {
  props: ["url", "comp"],
  components: {
    VglRenderer,
    VglScene,
    VglPerspectiveCamera,
    VglMesh,
    VglAmbient,
    VglOrthographicCamera,
    VglBoxGeometry,
    VglMeshStandardMaterial,
    VglAmbientLight,
    VglDirectionalLight,
    VglTextGeometry,
    DxDataGrid,
    DxColumn,
    DxSummary,
    DxTotalItem,
    DxExport,
    DxSelection,
    DxGroupPanel,
    DxGrouping,
    DxFilterRow,
    DxLoadPanel,
    DxMasterDetail,
    DxColumnFixing,
    DxStateStoring,
    DxHeaderFilter,
    DxFilterPanel,
    DxColumnChooser,
    DxPager,
    DxForm,
    DxPaging,
    DxScrolling,
    DxEditing,
    DxFormat,
    DxLookup,
    DxToolbar,
    DxItem,
  },

  data() {
    const scene = new THREE.Scene();
    // const composer = new THREE.EffectComposer(new WebGLRenderer())
    // const effectPass = new THREE.EffectPass(camera, new BloomEffect())
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    const dLight = new THREE.DirectionalLight(0xffffff);
    dLight.position.set(0, 1, 2);
    const aLight = new THREE.AmbientLight({
      color: 0xfafafa,
    });

    return {
      scene: scene,
      camera: camera,
      controls: [],
      renderer: renderer,
      dLight: dLight,
      aLight: aLight,

      speed: 0.01,
      depolar: null,
      depoSecim: "",
      lokasyonlar: [],
      gorselLokasyonlar: [], //grid e bas
      kutuGenislik: 4,
      kutuYukseklik: 4,
      kutuDerinlik: 4,
      bosIcinRenk: "#66BB6A",
      doluIcinRenk: "#EF5350",
    };
  },
  methods: {
    async listele() {
      if (this.depoSecim == null || this.depoSecim == "") {
        notify("Depo Seçimi Yapınız.", "error", 1000);
        return;
      }

      await this.lokasyonlariGetir();
      await this.lokasyonHesapla();
      this.gorselLokasyonlar.forEach((gL) => {
        var matColor = 0x66bb6a;
        if (gL.durum == "DOLU") {
          matColor = 0xef5350;
        }
        var geometry = new THREE.BoxGeometry(5, 5, 5);

        var material = new THREE.MeshStandardMaterial({
          side: THREE.FrontSide,
          color: matColor,
          wireframe: false,
        });
        const cb = new THREE.Mesh(geometry, material);
        cb.positon.set(gl.posX, gl.posY, gl.posZ);
        this.scene.add(cb);
      });

      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.camera.position.z = 5;

      this.scene.background = new THREE.Color("hsl(0, 100%, 100%)");
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.rotateSpeed = 0.9;
      this.controls.zoomSpeed = 3;
      this.controls.panSpeed = 0.5;
      this.controls.noZoom = false;
      this.controls.noPan = false;
      this.controls.staticMoving = true;
      this.controls.dynamicDampingFactor = 0.3;
    },
    async lokasyonHesapla() {
      var lokasyonlarGorselListe = [];
      var holler = await this.lokasyonListesiGetir("1");
      var siralar = await this.lokasyonListesiGetir("2");
      var katlar = await this.lokasyonListesiGetir("3");

      var aktifPosX = 1;
      var aktifPosY = 1;
      var aktifPosZ = 1;
      var holIndex = 1;
      holler.forEach((hol) => {
        var lokasyonGorsel = {
          id: "",
          posX: 1,
          posY: 1,
          posZ: 1,
          holKodu: hol.Code, //L1
          holAdi: hol.Name,
          holIndex: holIndex,
          siraKodu: "", //L2
          siraAdi: "",
          siraIndex: "",
          katKodu: "", //L3
          katAdi: "",
          katIndex: "",
          kutuRengi: "#66BB6A",
          durum: "", //DURUM
        };
        lokasyonGorsel.posZ = aktifPosZ;
        aktifPosZ = aktifPosZ + 5;
        var siraIndex = 1;
        aktifPosX = 1;
        siralar.forEach((sira) => {
          lokasyonGorsel.siraKodu = sira.Code;
          lokasyonGorsel.siraAdi = sira.Name;
          lokasyonGorsel.siraIndex = siraIndex;
          lokasyonGorsel.posX = aktifPosX;
          //15 arti veriyoruz çünkü her sıra 3 palet alacak.
          aktifPosX = aktifPosX + 15;

          var katIndex = 1;
          aktifPosY = 1;
          katlar.forEach((kat) => {
            lokasyonGorsel.katKodu = kat.Code;
            lokasyonGorsel.katAdi = kat.Name;
            lokasyonGorsel.katIndex = katIndex;
            lokasyonGorsel.id = hol.Code + "-" + sira.Code + "-" + kat.Code;
            lokasyonGorsel.posY = aktifPosY;
            aktifPosY = aktifPosY + 5;

            lokasyonlarGorselListe.push(
              JSON.parse(JSON.stringify(lokasyonGorsel))
            );
            katIndex++;
          });
          siraIndex++;
        });
        holIndex++;
      });
      this.gorselLokasyonlar = [];

      //Tüm bu hesapların sonunda tüm lokasyonları boş olarak elde etmiş oluyoruz gibi kısmen bu
      lokasyonlarGorselListe.forEach((lokasyonGorsel) => {
        var paletSayisi = this.lokasyonlar.filter(
          (s) =>
            s.l1 == lokasyonGorsel.holKodu &&
            s.l2 == lokasyonGorsel.siraKodu &&
            s.l3 == lokasyonGorsel.katKodu
        );

        var palet1 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet1.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-1";

        var palet2 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet2.posZ = palet2.posZ + 5;
        palet2.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-2";

        var palet3 = JSON.parse(JSON.stringify(lokasyonGorsel));
        palet3.posZ = palet3.posZ + 5;
        palet3.id =
          lokasyonGorsel.holKodu +
          "-" +
          lokasyonGorsel.siraKodu +
          "-" +
          lokasyonGorsel.katKodu +
          "-3";

        palet1.durum = "BOŞ";
        palet2.durum = "BOŞ";
        palet3.durum = "BOŞ";

        if (paletSayisi.length == 1) {
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
        } else if (paletSayisi.length == 2) {
          //iki ise 2 B mi ona bakıyoruz
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
          palet2.kutuRengi = "#D32F2F";
          palet2.durum = "DOLU";
          if (paletSayisi.filter((s) => s.paletTipi == "B").length == 2) {
            palet3.kutuRengi = "#D32F2F";
            palet3.durum = "DOLU";
          }
        } else if (paletSayisi.length >= 3) {
          palet1.kutuRengi = "#D32F2F";
          palet1.durum = "DOLU";
          palet2.kutuRengi = "#D32F2F";
          palet2.durum = "DOLU";
          palet3.kutuRengi = "#D32F2F";
          palet3.durum = "DOLU";
        } else {
        }

        this.gorselLokasyonlar.push(palet1);
        this.gorselLokasyonlar.push(palet2);
        this.gorselLokasyonlar.push(palet3);
      });
      //console.log(this.gorselLokasyonlar + "geldim");
    },
    async lokasyonListesiGetir(e) {
      try {
        this.$vs.loading();
        var response = await this.$http.post("v1/Dynamic/GetQueryReplaceData", {
          queryKey: "GetLocs" + e,
        });
        this.$vs.loading.close();
        return JSON.parse(response.data.data.dataJson);
      } catch (error) {
        this.$vs.loading.close();
        $vs.notify({
          title: "Hata",
          text: "Lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-right",
        });
        return [];
      }
    },
    async lokasyonlariGetir() {
      try {
        this.$vs.loading();
        var lokasyonlarResponse = await this.$http.get(
          "ProductLocation/GetAllByWarehouse?warehouseCode=" + this.depoSecim
        );
        this.lokasyonlar = lokasyonlarResponse.data;
        // console.log(this.lokasyonlar);
        this.$vs.loading.close();
      } catch (error) {
        this.$vs.loading.close();
        $vs.notify({
          title: "Hata",
          text: "Lütfen daha sonra tekrar deneyiniz.",
          color: "danger",
          position: "top-right",
        });
      }
    },
    async getDepolar() {
      this.$vs.loading();
      if (this.depolar == null) {
        this.kriterler1 = {
          queryKey: "GetWarehouses",
        };
        var response = await this.$http.post(
          "v1/Dynamic/GetQueryReplaceData",
          this.kriterler1
        );

        if (response !== null) {
          this.depolar = JSON.parse(response.data.data.dataJson);
        }
      }
      this.$vs.loading.close();
    },
    animate() {
      requestAnimationFrame(this.animate);
      this.renderer.render(this.scene, this.camera);
      this.controls.update();
    },
  },
  async created() {
    await this.getDepolar();
    try {
      this.scene.add(this.camera);
      this.scene.add(this.dLight);
      //this.scene.add(this.aLight);

      var geometry = new THREE.BoxGeometry(5, 5, 5);

      var matColor = 0x66bb6a;

      var material = new THREE.MeshStandardMaterial({
        side: THREE.FrontSide,
        color: matColor,
        wireframe: false,
      });
      const cb = new THREE.Mesh(geometry, material);
      this.scene.add(cb);

      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.camera.position.z = 5;

      this.scene.background = new THREE.Color("hsl(0, 100%, 100%)");
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.rotateSpeed = 0.9;
      this.controls.zoomSpeed = 3;
      this.controls.panSpeed = 0.5;
      this.controls.noZoom = false;
      this.controls.noPan = false;
      this.controls.staticMoving = true;
      this.controls.dynamicDampingFactor = 0.3;
    } catch (error) {
      console.log(error);
    }
  },
  mounted() {
    console.log(this.$refs);
    this.$refs.canvasim.appendChild(this.renderer.domElement);
    this.animate();
  },
};
</script>
<style lang="scss" scoped>
.landscape {
  width: 100%;
  height: 500px;
}
</style>
