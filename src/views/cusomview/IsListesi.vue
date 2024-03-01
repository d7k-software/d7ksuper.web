<template >
  <div>
    <div class="vx-row">
      <div class="vx-col w-full lg:w-4/12"></div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select
          autocomplete
          label="Bölüm Seç"
          class="w-full"
          v-model="seciliBolum"
          @change="vsTezgahlariGetir()"
        >
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD + ' - '+item.AD"
            v-for="(item, index) in vsbolumler"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select autocomplete label="Tezgah Seç" class="w-full" v-model="seciliTezgah">
          <vs-select-item
            :key="index"
            :value="item.KOD"
            :text="item.KOD + ' - '+item.AD"
            v-for="(item, index) in vstezgahlar"
          />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="danger"
          @click="clearPage()"
          class="w-full"
          style="margin-top: 20px"
        >Temizle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button
          color="success"
          @click="isListesiGetir()"
          class="w-full"
          style="margin-top: 20px"
        >Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px;margin-bottom:40px">
      <div class="vx-col w-full">
        <DxGantt
          :task-list-width="600"
          scale-type="hours"
          ref="ganttRef"
          id="gantCss"
          :task-content-template="taskContentTemplate"
        >
          <!-- :onContentReady="onGanttContentReady" -->
          <!--days , weeks :width="120"  -->
          <DxTasks :data-source="gantSatirlar" />
          <DxToolbar>
            <DxItem name="undo" />
            <DxItem name="redo" />
            <DxItem name="separator" />
            <DxItem name="collapseAll" />
            <DxItem name="expandAll" />
            <DxItem name="separator" />
            <DxItem name="addTask" />
            <DxItem name="deleteTask" />
            <DxItem name="separator" />
            <DxItem name="zoomIn" />
            <DxItem name="zoomOut" />
          </DxToolbar>
          <DxGanttHeaderFilter :visible="true" />
          <DxFilterRow :visible="true" />
          <DxEditing :enabled="false" />

          <DxColumn :width="340" data-field="ad" caption="Tezgah - İş Emri" />
          <template #taskContentTemplate="{ data: item }">
            <div
              class="custom-task custom-task-color-5"
              :style="{width: item.taskSize.width + 'px'}"
            >
              <div class="custom-task-img-wrapper"></div>
              <div class="custom-task-wrapper">
                <div class="custom-task-title">{{ item.taskData.bar }}</div>
              </div>
              <div class="custom-task-progress" :style="{width: item.taskData.progress + '%'}" />
            </div>
          </template>

          <DxColumn
            :width="90"
            data-field="bar"
            caption="Bakiye.Mik."
            alignment="right"
            :visible="false"
          />
          <DxColumn :width="130" data-field="start" caption="Başlangıç" data-type="datetime" />
          <DxColumn :width="130" data-field="end" caption="Bitiş" data-type="datetime" />
        </DxGantt>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DxGantt,
  DxTasks,
  DxDependencies,
  DxResources,
  DxResourceAssignments,
  DxColumn,
  DxEditing,
  DxValidation,
  DxToolbar,
  DxItem,
  DxGanttHeaderFilter,
  DxFilterRow,
  DxStripLine
} from "devextreme-vue/gantt";
import "devextreme/dist/css/dx.light.css";
import "devexpress-gantt/dist/dx-gantt.min.css";

export default {
  props: ["comp"],
  components: {
    DxGantt,
    DxTasks,
    DxDependencies,
    DxResources,
    DxResourceAssignments,
    DxColumn,
    DxEditing,
    DxValidation,
    DxToolbar,
    DxItem,
    DxGanttHeaderFilter,
    DxFilterRow,
    DxStripLine
  },
  data() {
    return {
      isEmirleri: [],
      bolumler: [],
      tezgahlar: [],
      gantSatirlar: [],
      seciliBolum: "",
      seciliTezgah: "",
      vsbolumler: [],
      vstezgahlar: []
    };
  },
  computed: {
    gantt: function() {
      return this.$refs["ganttRef"].instance;
    }
  },

  methods: {
    async clearPage() {
      this.seciliBolum = null;
      this.seciliTezgah = null;
      this.gantSatirlar = [];
      this.gantt.refresh();
    },
    async duzenle() {
      if (this.bolumler.length > 0) {
        var rows = [];
        var say = 1;
        for (var i = 0; i < this.bolumler.length; i++) {
          var row = {
            start: "",
            end: "",
            parentId: 0,
            id: say,
            progress: 0,
            title: this.bolumler[i].BOLUM,
            isemri: "",
            bolum: this.bolumler[i].BOLUM,
            sira: 0,
            ad: this.bolumler[i].BOLUM,
            bar: ""
          };
          rows.push(row);
          say = say + 1;
        }
        var tezgahsay = rows.length + 1;
        for (var x = 0; x < this.tezgahlar.length; x++) {
          let eslesme = rows.filter(
            y => y.bolum.trim() == this.tezgahlar[x].BOLUM.trim()
          );
          if (eslesme.length > 0) {
            var row = {
              start: "",
              end: "",
              parentId: eslesme[0].id,
              id: tezgahsay,
              progress: this.tezgahlar[x].PROGRESS,
              title: this.tezgahlar[x].TEZGAH,
              isemri: "",
              bolum: this.tezgahlar[x].BOLUM,
              sira: 0,
              ad: this.tezgahlar[x].TEZGAH,
              bar: "."
            };
            tezgahsay = tezgahsay + 1;
            rows.push(row);
          }
        }
        var isSay = rows.length + 1;
        for (var a = 0; a < this.isEmirleri.length; a++) {
          let esles = rows.filter(
            b => b.title.trim() == this.isEmirleri[a].TEZGAH.trim()
          );
          if (esles.length > 0) {
            var row = {
              start: this.isEmirleri[a].R_LATEST_B_DATETIME,
              end: this.isEmirleri[a].R_LATEST_E_DATETIME,
              parentId: esles[0].id,
              id: isSay,
              progress: this.isEmirleri[a].PROGRESS,
              title: this.isEmirleri[a].TEZGAH,
              isemri: this.isEmirleri[a].ISEMRI,
              bolum: this.isEmirleri[a].BOLUM,
              sira: this.isEmirleri[a].SIRA,
              ad: this.isEmirleri[a].ISEMRI,
              bar: this.isEmirleri[a].BARACIKLAMA
            };
            isSay = isSay + 1;
            rows.push(row);
          }
        }
        // Bu kısımda her Tezgahın değerlerini alıp ilk ve son tarih aralıklarını yazıcam
        for (var e = 0; e < this.tezgahlar.length; e++) {
          let tezgaz = rows.filter(
            b =>
              b.title.trim() == this.tezgahlar[e].TEZGAH.trim() &&
              b.bolum.trim() == this.tezgahlar[e].BOLUM.trim()
          );
          if (tezgaz.length > 0) {
            let minDate = null;
            let maxDate = null;
            tezgaz.forEach(item => {
              if (item.start != "" && item.end != "") {
                const start = item.start;
                const end = item.end;

                if (minDate === null || start < minDate) {
                  minDate = start;
                }

                if (maxDate === null || end > maxDate) {
                  maxDate = end;
                }
              }
            });
            tezgaz[0].start = minDate;
            tezgaz[0].end = maxDate;
          }
        }
        // Bu kısımda her bölümün değerlerini alıp ilk ve son tarih aralıklarını yazıcam
        for (var d = 0; d < this.bolumler.length; d++) {
          let toplam = rows.filter(
            b => b.bolum.trim() == this.bolumler[d].BOLUM.trim()
          );
          // Bu kısımda her bölümün değerlerini alıp ilk ve son tarih aralıklarını yazıcam
          if (toplam.length > 0) {
            let minDate = null;
            let maxDate = null;
            toplam.forEach(item => {
              if (item.start != "" && item.end != "") {
                const start = item.start;
                const end = item.end;

                if (minDate === null || start < minDate) {
                  minDate = start;
                }

                if (maxDate === null || end > maxDate) {
                  maxDate = end;
                }
              }
            });
            toplam[0].start = minDate;
            toplam[0].end = maxDate;
          }
        }
        this.gantSatirlar = rows;
        this.gantt.refresh();
      }
    },
    async isListesiGetir() {
      var bolum = "TUMU";
      var tezgah = "TUMU";
      if (this.seciliBolum != "" && this.seciliBolum != null) {
        bolum = this.seciliBolum;
      }
      if (this.seciliTezgah != "" && this.seciliTezgah != null) {
        tezgah = this.seciliTezgah;
      }
      this.$vs.loading();
      this.kriterler1 = {
        metin1: bolum,
        metin2: tezgah,
        queryKey: "IsListesiGetirGant_IsEmirleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.isEmirleri = JSON.parse(response.data.data.dataJson);

          this.kriterler2 = {
            metin1: bolum,
            queryKey: "IsListesiGetirGant_Bolumler"
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
            .then(async response => {
              this.bolumler = JSON.parse(response.data.data.dataJson);
              this.kriterler3 = {
                metin1: tezgah,
                queryKey: "IsListesiGetirGant_Tezgahlar"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler3)
                .then(async response => {
                  this.tezgahlar = JSON.parse(response.data.data.dataJson);
                  await this.duzenle();
                  this.$vs.loading.close();
                });
            });
        });
    },
    async vsTezgahlariGetir() {
      this.seciliTezgah = null;
      this.kriterler1 = {
        metin1: this.seciliBolum,
        queryKey: "BolumunTezgahlariniGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      if (response !== null) {
        this.vstezgahlar = JSON.parse(response.data.data.dataJson);
      }
    },
    async vsBolumleriGetir() {
      this.kriterler1 = {
        metin1: "GECOUST",
        metin2: "I00GK1",
        queryKey: "DinamikGrupDataGetir"
      };
      var response = await this.$http.post(
        "v1/Dynamic/GetQueryReplaceData",
        this.kriterler1
      );
      if (response !== null) {
        this.vsbolumler = JSON.parse(response.data.data.dataJson);
      }
    }
  },
  created() {
    this.vsBolumleriGetir();
  }
};
</script>

<style>
#gantt {
  height: 700px;
}
.custom-task-color-0 {
  background-color: #5c57c9;
}

.custom-task-color-1 {
  background-color: #35b86b;
}

.custom-task-color-2 {
  background-color: #45a4e7;
}

.custom-task-color-3 {
  background-color: #db4747;
}

.custom-task-color-4 {
  background-color: #ce5b47;
}

.custom-task-color-5 {
  background-color: #f78119;
}

.custom-task-color-6 {
  background-color: #9f47ce;
}

.custom-task-wrapper {
  padding: 5px;
  color: #000;
}
.dx-gantt .dx-row {
  height: 50px;
}
.custom-task-progress {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0%;
  height: 100%;
  background: rgba(0, 0, 0, 0.2);
}
#gantCss {
  height: 83vh !important;
}
</style>