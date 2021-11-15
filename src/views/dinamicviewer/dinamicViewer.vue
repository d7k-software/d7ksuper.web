<template>
<div>
    <crm-added v-if="type == 0 && page != null && page.includes('GetSalesActivities')">
    </crm-added>
    <grp-added v-if="type == 0 && page != null && page.includes('GetGraphics')">
    </grp-added>
    <todo-added v-if="type == 0 && page != null && page.includes('GetTodo')">
    </todo-added>
    <special-work-added v-if="type == 0 && page != null && page.includes('SpecialGetWork')">
    </special-work-added>
    <counting-add v-if="type == 0 && page != null && page.includes('GetCountings')">
    </counting-add>
    <dinamic-table v-if="type == 4 || type == 12" :url="url" :comp="comp"></dinamic-table>
    <dinamic-master-table v-if="type == 6" :url="url" :comp="comp"></dinamic-master-table>
    <dinamic-pivot v-if="type == 5 || type == 13" :url="url" :comp="comp"></dinamic-pivot>
    <dinamic-stock v-if="type == 7" :url="url" :comp="comp"></dinamic-stock>
    <dinamic-apex-chart v-if="type == 10" :url="url"></dinamic-apex-chart>
    <dinamic-apex-column-chart v-if="type == 11" :url="url"></dinamic-apex-column-chart>
    <bench-identification v-if="comp.key==='GetBenches'"></bench-identification>
    <check-point v-if="comp.key==='GetCheckPoints'"></check-point>
    <production-control v-if="comp.key==='GetQuestions'"> </production-control>
    <unsuitability-list v-if="type==0 && comp.key=='UnsuitabilityList'" :url="url" :comp="comp"></unsuitability-list>
    <add-unsuitability v-if="type==0 && comp.key=='CreateUnsuitability'" />
    <add-stokKartTanimlari v-if="type==0 && comp.key=='StokKartTanimlari'" />
    <add-cariKartTanimlari v-if="type==0 && comp.key=='CariKartTanimlari'" :comp="comp" />
    
    <rapor-sevkiyatRaporuTemel v-if="type==1801 && comp.key=='SevkiyatRaporuTemel'" :comp="comp" />
    <rapor-sevkiyatRaporuMusteri v-if="type==1802 && (comp.key=='SevkiyatRaporuMusteri')" :comp="comp" />
    <rapor-sevkiyatRaporuUrun v-if="type==1803 && comp.key=='SevkiyatRaporuUrun'" :comp="comp" />
    <rapor-sevkiyatRaporuTemsilci v-if="type==1804 && comp.key=='SevkiyatRaporuTemsilci'" :comp="comp" />


    <!-- <rapor-sevkiyatRaporuTemelDetayListele v-if="type==1801 && comp.key=='SevkiyatRaporuTemelDetayListele'" :comp="comp" /> -->
    <!-- <rapor-sevkiyatRaporuMusteriListele v-if="type==1801 && comp.key=='SevkiyatRaporuMusteriListele'" :comp="comp" />
    <rapor-sevkiyatRaporuMusteriDetayListele1 v-if="type==1801 && comp.key=='SevkiyatRaporuMusteriDetayListele1'" :comp="comp" />
    <rapor-sevkiyatRaporuMusteriDetayListele2 v-if="type==1801 && comp.key=='SevkiyatRaporuMusteriDetayListele2'" :comp="comp" />
    <rapor-sevkiyatRaporuMusteriDetayListele3 v-if="type==1801 && comp.key=='SevkiyatRaporuMusteriDetayListele3'" :comp="comp" /> -->

    <section-view v-if="type==17" :url="url" :comp="comp" />
</div>
</template>

<script>
import DinamicMasterTable from "./dinamicMasterTable";
import DinamicApexChart from "./dinamicApexPieChart";
import DinamicApexColumnChart from "./dinamicApexColumnChart";
import DinamicTable from "./dinamicTable";
import DinamicStock from "./dinamicStock";
import DinamicPivot from "./dinamicPivot";
import CrmAdded from "../cusomview/crmAdded";
import TodoAdd from "../cusomview/todoAdd";
import SpecialWorkAdd from "../cusomview/specialWorkAdd";
import GraphicAdded from "../cusomview/graphicAdded";
import CountingAdd from "../cusomview/countingAdd";
import BenchIdentification from "../cusomview/benchIdentification";
import GetCheckPoints from "../cusomview/checkPoint";
import GetQuestions from "../cusomview/createQuestions";
import UnsuitabilityList from "../cusomview/unsuitability";
import CreateUnsuitability from "../cusomview/addUnsuitability";
import StokKartTanimlari from "../cusomview/addStokKartTanimlari";
import CariKartTanimlari from "../cusomview/addCariKartTanimlari";

import SevkiyatRaporuTemel from "../cusomview/raporSevkiyatRaporuTemel";
import SevkiyatRaporuMusteri from "../cusomview/raporSevkiyatRaporuMusteri";
import SevkiyatRaporuUrun from "../cusomview/raporSevkiyatRaporuUrun";
import SevkiyatRaporuTemsilci from "../cusomview/raporSevkiyatRaporuTemsilci";

//import SevkiyatRaporuTemelDetayListele from "../cusomview/raporSevkiyatRaporuTemel";
//import SevkiyatRaporuMusteriListele from "../cusomview/raporSevkiyatRaporuMusteri";
//import SevkiyatRaporuMusteriDetayListele1 from "../cusomview/raporSevkiyatRaporuMusteri";
//import SevkiyatRaporuMusteriDetayListele2 from "../cusomview/raporSevkiyatRaporuMusteri";
//import SevkiyatRaporuMusteriDetayListele3 from "../cusomview/raporSevkiyatRaporuMusteri";

import Section17View from "../cusomview/section17View";

export default {
    components: {
        "dinamic-master-table": DinamicMasterTable,
        "dinamic-table": DinamicTable,
        "dinamic-stock": DinamicStock,
        "dinamic-pivot": DinamicPivot,
        "crm-added": CrmAdded,
        "grp-added": GraphicAdded,
        "todo-added": TodoAdd,
        "special-work-added": SpecialWorkAdd,
        "counting-add": CountingAdd,
        "dinamic-apex-chart": DinamicApexChart,
        "dinamic-apex-column-chart": DinamicApexColumnChart,
        "bench-identification": BenchIdentification,
        "check-point": GetCheckPoints,
        "production-control": GetQuestions,
        "unsuitability-list": UnsuitabilityList,
        "add-unsuitability": CreateUnsuitability,
        "add-stokKartTanimlari": StokKartTanimlari,
        "add-cariKartTanimlari": CariKartTanimlari,

        "rapor-sevkiyatRaporuTemel": SevkiyatRaporuTemel,
        "rapor-sevkiyatRaporuMusteri": SevkiyatRaporuMusteri,
        "rapor-sevkiyatRaporuUrun": SevkiyatRaporuUrun,
        "rapor-sevkiyatRaporuTemsilci": SevkiyatRaporuTemsilci,

        // "rapor-sevkiyatRaporuTemelDetayListele": SevkiyatRaporuTemelDetayListele,
        // "rapor-sevkiyatRaporuMusteriListele": SevkiyatRaporuMusteriListele,
        // "rapor-sevkiyatRaporuMusteriDetayListele1": SevkiyatRaporuMusteriDetayListele1,
        // "rapor-sevkiyatRaporuMusteriDetayListele2": SevkiyatRaporuMusteriDetayListele2,
        // "rapor-sevkiyatRaporuMusteriDetayListele3": SevkiyatRaporuMusteriDetayListele3,


        "section-view": Section17View
    },
    props: ["type", "url", "comp"],
    data() {
        return {
            type,
            url,
            comp,
            page: null,
        };
    },
    created() {
        this.page = this.$route.params.paramsId;
    },
};
</script>

<style>
.con-vs-popup.fullscreen .vs-popup {
    width: 100%;
    height: auto;
}
</style>
