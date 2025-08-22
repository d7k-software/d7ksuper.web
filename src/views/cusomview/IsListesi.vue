<template>
  <div>
    <div class="vx-row">
      <!-- <div class="vx-col w-full lg:w-2/12"></div> -->
      <div class="vx-col w-full lg:w-2/12">
        <vs-select autocomplete label="Bölüm Seç" class="w-full" v-model="seciliBolum" @change="vsTezgahlariGetir()">
          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
            v-for="(item, index) in vsbolumler" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-select autocomplete label="Tezgah Seç" class="w-full" v-model="seciliTezgah">
          <vs-select-item :key="index" :value="item.KOD" :text="item.KOD + ' - ' + item.AD"
            v-for="(item, index) in vstezgahlar" />
        </vs-select>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button color="danger" @click="clearPage()" class="w-full" style="margin-top: 20px">Temizle</vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">

      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button color="warning" @click="exportGanttBars" class="w-full" style="margin-top:20px">
          Excel (Gantt)
        </vs-button>
      </div>
      <div class="vx-col w-full lg:w-2/12">
        <vs-button color="success" @click="isListesiGetir()" class="w-full" style="margin-top: 20px">Listele</vs-button>
      </div>
    </div>
    <div class="vx-row" style="margin-top: 10px;margin-bottom:40px">
      <div class="vx-col w-full">
        <DxGantt :task-list-width="600" scale-type="hours" ref="ganttRef" id="gantCss"
          :task-content-template="taskContentTemplate">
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
            <div class="custom-task custom-task-color-5" :style="{ width: item.taskSize.width + 'px' }">
              <div class="custom-task-img-wrapper"></div>
              <div class="custom-task-wrapper">
                <div class="custom-task-title">{{ item.taskData.bar }}</div>
              </div>
              <div class="custom-task-progress" :style="{ width: item.taskData.progress + '%' }" />
            </div>
          </template>

          <DxColumn :width="90" data-field="bar" caption="Bakiye.Mik." alignment="right" :visible="false" />
          <DxColumn :width="130" data-field="start" caption="Başlangıç" data-type="datetime" />
          <DxColumn :width="130" data-field="end" caption="Bitiş" data-type="datetime" />
        </DxGantt>

        <DxDataGrid ref="hiddenGrid" :data-source="gantSatirlar" key-expr="id" :show-borders="false"
          :remote-operations="false" :column-auto-width="true"
          style="position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden">
          <DxGridColumn :width="340" data-field="ad" caption="Tezgah - İş Emri" />
          <DxGridColumn :width="90" data-field="bar" caption="Bakiye.Mik." alignment="right" :visible="false" />
          <DxGridColumn :width="130" data-field="start" caption="Başlangıç" data-type="datetime" />
          <DxGridColumn :width="130" data-field="end" caption="Bitiş" data-type="datetime" />
        </DxDataGrid>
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
import { DxDataGrid, DxColumn as DxGridColumn } from "devextreme-vue/data-grid";
import { exportDataGrid } from "devextreme/excel_exporter";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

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
    DxStripLine,
    DxDataGrid,
    DxGridColumn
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
    gantt: function () {
      return this.$refs["ganttRef"].instance;
    }
  },

  methods: {


async exportGanttBars() {
  try {
    const rows = this.gantSatirlar || [];
    if (!rows.length) {
      this.$vs.notify({ color: "warning", title: "Uyarı", text: "Export edilecek veri yok." });
      return;
    }

    // ---------- Güçlü YEREL tarih parse ----------
    function parseLocal(v) {
      if (v == null || v === "") return null;
      if (v instanceof Date) return isNaN(v.getTime()) ? null : v;

      if (typeof v === "number") {
        var ms = v < 1e12 ? v * 1000 : v;
        var dNum = new Date(ms);
        return isNaN(dNum.getTime()) ? null : dNum;
      }

      var s = String(v).trim(), m;

      // /Date(1692681120000)/
      m = s.match(/\/Date\((\d+)\)\//);
      if (m) {
        var d1 = new Date(+m[1]);
        return isNaN(d1.getTime()) ? null : d1;
      }

      // YYYY-MM-DD HH:mm[:ss][.sss]
      m = s.match(/^(\d{4})[-\/\.](\d{2})[-\/\.](\d{2})[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/);
      if (m) {
        var d2 = new Date(+m[1], +m[2]-1, +m[3], +m[4], +m[5], +(m[6]||0), +(m[7]||0));
        return isNaN(d2.getTime()) ? null : d2;
      }

      // DD.MM.YYYY HH:mm[:ss][.sss]
      m = s.match(/^(\d{2})\.(\d{2})\.(\d{4})[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/);
      if (m) {
        var d3 = new Date(+m[3], +m[2]-1, +m[1], +m[4], +m[5], +(m[6]||0), +(m[7]||0));
        return isNaN(d3.getTime()) ? null : d3;
      }

      // ISO + tz (Z / +hh:mm) → zonu YOK SAY, yerel gibi kur
      m = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+\-]\d{2}:\d{2})$/i);
      if (m) {
        var d4 = new Date(+m[1], +m[2]-1, +m[3], +m[4], +m[5], +(m[6]||0), +(m[7]||0));
        return isNaN(d4.getTime()) ? null : d4;
      }

      var d5 = new Date(s);
      return isNaN(d5.getTime()) ? null : d5;
    }

    // Excel'e yazarken UTC kullan (Excel saat kaydırmasın)
    function toUTCDate(date) {
      return new Date(Date.UTC(
        date.getFullYear(), date.getMonth(), date.getDate(),
        date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds()
      ));
    }

    // Boyama indeksini "naive UTC" ile hesapla (tz farkı sıfırlanır)
    function stampLocal(d) {
      return Date.UTC(
        d.getFullYear(), d.getMonth(), d.getDate(),
        d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds()
      );
    }

    // Satırları çöz
    var parsed = rows.map(function (r) {
      return { ...r, __s: parseLocal(r.start), __e: parseLocal(r.end) };
    });
    var timed = parsed.filter(function (r) { return r.__s && r.__e; });
    if (!timed.length) {
      this.$vs.notify({ color: "warning", title: "Uyarı", text: "Başlangıç/Bitiş içeren satır bulunamadı." });
      return;
    }

    // ---------- Eksen: gün 00:00 → son gün +1 00:00 ----------
    function startOfDay(d){ return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0,0,0,0); }
    function addHours(d,h){ return new Date(d.getTime() + h*3600000); }

    var minStart = timed[0].__s, maxEnd = timed[0].__e;
    for (var i = 1; i < timed.length; i++) {
      if (timed[i].__s < minStart) minStart = timed[i].__s;
      if (timed[i].__e > maxEnd)   maxEnd   = timed[i].__e;
    }
    var axisStart = startOfDay(minStart);
    var axisEnd   = addHours(startOfDay(maxEnd), 24);

    // Saat kolonları (tam günler)
    var hours = [];
    for (var t = new Date(axisStart); t < axisEnd; t = addHours(t, 1)) hours.push(new Date(t));

    // ---------- Excel (TEK SAYFA: Gantt) ----------
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet("Gantt");

    ws.columns = [
      { header: "Tezgah - İş Emri", key: "task", width: 45 },
      { header: "Başlangıç",        key: "s",    width: 20 },
      { header: "Bitiş",            key: "e",    width: 20 }
    ];
    var firstHourCol = 4;
    for (var hc = 0; hc < hours.length; hc++) ws.getColumn(firstHourCol + hc).width = 3;

    // Sol 3 sütunu 2 satır birleştir
    ws.mergeCells(1,1,2,1); ws.getCell(1,1).value = "Tezgah - İş Emri";
    ws.mergeCells(1,2,2,2); ws.getCell(1,2).value = "Başlangıç";
    ws.mergeCells(1,3,2,3); ws.getCell(1,3).value = "Bitiş";
    ws.getCell(1,1).alignment = { vertical: "middle" };
    ws.getCell(1,2).alignment = { vertical: "middle" };
    ws.getCell(1,3).alignment = { vertical: "middle" };

    // Üst satır (gün başlıkları) / Alt satır (00..23)
    for (var day = new Date(axisStart); day < axisEnd; day = addHours(day, 24)) {
      var title = day.toLocaleDateString("tr-TR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" });
      var dayStartIdx = Math.floor((stampLocal(day) - stampLocal(axisStart)) / 3600000);
      var mergeFrom = firstHourCol + dayStartIdx;
      var mergeTo   = mergeFrom + 24 - 1;

      ws.mergeCells(1, mergeFrom, 1, mergeTo);
      ws.getCell(1, mergeFrom).value = title;
      ws.getCell(1, mergeFrom).alignment = { horizontal: "center" };

      for (var h = 0; h < 24; h++) {
        var col = mergeFrom + h;
        var c = ws.getCell(2, col);
        c.value = String(h).padStart(2, "0");
        c.alignment = { horizontal: "center" };
      }
    }

    // ---------- Hiyerarşi + sıralama ----------
    var children = new Map();
    for (var ri = 0; ri < parsed.length; ri++) {
      var pr = parsed[ri];
      var p = pr.parentId || 0;
      if (!children.has(p)) children.set(p, []);
      children.get(p).push(pr);
    }
    var byId = new Map(parsed.map(function(r){ return [r.id, r]; }));

    function parseTezgahKey(str) {
      var first = String(str || "").split(" - ")[0];
      var m = first.match(/^([A-Za-z]+)?(\d+)-(\d+)/);
      if (m) return { prefix: m[1] || "", a: +m[2] || 0, b: +m[3] || 0, raw: first };
      var digits = first.replace(/\D+/g, "");
      return { prefix: "", a: 0, b: +digits || 0, raw: first };
    }
    function compareTezgah(a, b) {
      var ka = parseTezgahKey(a.ad), kb = parseTezgahKey(b.ad);
      if (ka.prefix !== kb.prefix) return ka.prefix < kb.prefix ? -1 : 1;
      if (ka.a !== kb.a) return ka.a - kb.a;
      if (ka.b !== kb.b) return ka.b - kb.b;
      return ka.raw < kb.raw ? -1 : (ka.raw > kb.raw ? 1 : 0);
    }
    function sortChildren(parentId, list) {
      if (!list || !list.length) return list;
      var parent = byId.get(parentId);
      if (parent && parent.parentId === 0) {
        list.sort(compareTezgah); // Bölüm altı tezgahlar
      } else if (parentId && children.has(parentId)) {
        list.sort(function(a,b){
          var sa = (a && a.sira !== undefined && a.sira !== null && a.sira !== "") ? Number(a.sira) : 0;
          var sb = (b && b.sira !== undefined && b.sira !== null && b.sira !== "") ? Number(b.sira) : 0;
          if (sa !== sb) return sa - sb;
          var ta = a.__s ? a.__s.getTime() : 0;
          var tb = b.__s ? b.__s.getTime() : 0;
          return ta - tb;
        });
      }
      return list;
    }

    var ordered = [];
    (function walk(pid){
      var list = children.get(pid) || [];
      list = sortChildren(pid, list.slice());
      for (var i2 = 0; i2 < list.length; i2++) {
        var node = list[i2];
        ordered.push(node);
        walk(node.id);
      }
    })(0);

    function levelOf(r) {
      var lvl = 0, cur = r;
      while (cur && cur.parentId && byId.get(cur.parentId)) { lvl++; cur = byId.get(cur.parentId); }
      return lvl;
    }

    // ---------- Boyama ----------
    var barFill    = { type: "pattern", pattern: "solid", fgColor: { argb: "FFED7D31" } };
    var parentFill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE2EAF2" } };
    var HOUR = 3600000, base = stampLocal(axisStart);

    var rIdx = 3;
    for (var oi = 0; oi < ordered.length; oi++) {
      var r = ordered[oi];
      var row = ws.getRow(rIdx++);
      var indent = new Array(levelOf(r) * 2 + 1).join(" ");

      row.getCell(1).value = indent + (r.ad || "");
      row.getCell(2).value = r.__s ? toUTCDate(r.__s) : null;
      row.getCell(3).value = r.__e ? toUTCDate(r.__e) : null;
      row.getCell(2).numFmt = "yyyy-mm-dd hh:mm";
      row.getCell(3).numFmt = "yyyy-mm-dd hh:mm";

      if (r.__s && r.__e) {
        var sIdx = Math.floor((stampLocal(r.__s) - base) / HOUR); // dahil
        var eIdx = Math.ceil ((stampLocal(r.__e) - base) / HOUR); // hariç
        if (sIdx < 0) sIdx = 0;
        if (eIdx > hours.length) eIdx = hours.length;
        for (var ix = sIdx; ix < eIdx; ix++) {
          var cell = row.getCell(firstHourCol + ix);
          cell.fill = r.isemri ? barFill : parentFill;
        }
      } else {
        row.getCell(1).fill = parentFill;
      }
    }

    // stiller
    ws.getRow(1).font = { bold: true };
    ws.views = [{ state: "frozen", xSplit: 3, ySplit: 2 }];

    // Hafif kenarlık
    var lastRow = ws.rowCount, lastCol = ws.columnCount;
    for (var rr = 1; rr <= lastRow; rr++) {
      for (var cc = 1; cc <= lastCol; cc++) {
        ws.getCell(rr, cc).border = { top:{style:"hair"}, left:{style:"hair"}, bottom:{style:"hair"}, right:{style:"hair"} };
      }
    }

    const buf = await wb.xlsx.writeBuffer();
    saveAs(new Blob([buf], { type: "application/octet-stream" }), "Gantt_Hucre.xlsx");
    this.$vs.notify({ color: "success", title: "Hazır", text: "Excel (Gantt) oluşturuldu." });
  } catch (e) {
    console.error(e);
    this.$vs.notify({ color: "danger", title: "Hata", text: "Excel oluşturulamadı." });
  }
},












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

        await this.$nextTick();
        const grid = this.$refs.hiddenGrid && this.$refs.hiddenGrid.instance;
        if (grid) {
          await grid.getDataSource().reload();
          grid.refresh();
        }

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