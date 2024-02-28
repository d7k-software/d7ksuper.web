<template>
  <div>
    <DxGantt :task-list-width="600" :height="700" scale-type="hours" ref="ganttRef">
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

      <DxEditing :enabled="false" />

      <DxColumn :width="320" data-field="ad" caption="Tezgah - İş Emri" />
      <DxColumn :width="140" data-field="start" caption="start" data-type="datetime" />
      <DxColumn :width="140" data-field="end" caption="end" data-type="datetime" />
    </DxGantt>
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
  DxItem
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
    DxItem
  },
  data() {
    return {
      isEmirleri: [],
      bolumler: [],
      tezgahlar: [],
      gantSatirlar: []
    };
  },
  computed: {
    gantt: function() {
      return this.$refs["ganttRef"].instance;
    }
  },

  methods: {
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
            ad: this.bolumler[i].BOLUM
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
              ad: this.tezgahlar[x].TEZGAH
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
              start: new Date(this.isEmirleri[a].R_LATEST_B_DATETIME),
              end: new Date(this.isEmirleri[a].R_LATEST_E_DATETIME),
              parentId: esles[0].id,
              id: isSay,
              progress: this.isEmirleri[a].PROGRESS,
              title: this.isEmirleri[a].TEZGAH,
              isemri: this.isEmirleri[a].ISEMRI,
              bolum: this.isEmirleri[a].BOLUM,
              sira: this.isEmirleri[a].SIRA,
              ad: this.isEmirleri[a].ISEMRI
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
                const start = new Date(item.start);
                const end = new Date(item.end);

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
                const start = new Date(item.start);
                const end = new Date(item.end);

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
      this.kriterler1 = {
        queryKey: "IsListesiGetirGant_IsEmirleri"
      };
      await this.$http
        .post("v1/Dynamic/GetQueryReplaceData", this.kriterler1)
        .then(async response => {
          this.isEmirleri = JSON.parse(response.data.data.dataJson);

          this.kriterler2 = {
            queryKey: "IsListesiGetirGant_Bolumler"
          };
          await this.$http
            .post("v1/Dynamic/GetQueryReplaceData", this.kriterler2)
            .then(async response => {
              this.bolumler = JSON.parse(response.data.data.dataJson);
              this.kriterler3 = {
                queryKey: "IsListesiGetirGant_Tezgahlar"
              };
              await this.$http
                .post("v1/Dynamic/GetQueryReplaceData", this.kriterler3)
                .then(async response => {
                  this.tezgahlar = JSON.parse(response.data.data.dataJson);
                  this.duzenle();
                });
            });
        });
    }
  },
  created() {
    this.isListesiGetir();
  }
};
</script>

<style>
#gantt {
  height: 700px;
}
</style>