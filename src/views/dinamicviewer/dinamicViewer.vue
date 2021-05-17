<template>
  <div>
    <crm-added
      v-if="type == 0 && page != null && page.includes('GetSalesActivities')"
    >
    </crm-added>
    <grp-added v-if="type == 0 && page != null && page.includes('GetGraphics')">
    </grp-added>
    <todo-added v-if="type == 0 && page != null && page.includes('GetTodo')">
    </todo-added>
    <counting-add
      v-if="type == 0 && page != null && page.includes('GetCountings')"
    >
    </counting-add>
<<<<<<< Updated upstream
    <dinamic-table v-if="type == 4" :url="url" :comp="comp"></dinamic-table>
    <dinamic-master-table v-if="type == 6" :url="url" :comp="comp"></dinamic-master-table>
    <dinamic-pivot v-if="type == 5" :url="url" :comp="comp"></dinamic-pivot>
    <dinamic-stock v-if="type == 7" :url="url" :comp="comp"></dinamic-stock>
=======
    <dinamic-table v-if="type == 4" :url="url"></dinamic-table>
    <dinamic-master-table v-if="type == 6" :url="url"></dinamic-master-table>
    <dinamic-pivot v-if="type == 5" :url="url"></dinamic-pivot>
    <dinamic-stock v-if="type == 7" :url="url"></dinamic-stock>
>>>>>>> Stashed changes
    <dinamic-apex-chart v-if="type == 10" :url="url"></dinamic-apex-chart>
    <dinamic-apex-column-chart
      v-if="type == 11"
      :url="url"
    ></dinamic-apex-column-chart>
 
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
import GraphicAdded from "../cusomview/graphicAdded";
import CountingAdd from "../cusomview/countingAdd";
export default {
  components: {
    "dinamic-master-table": DinamicMasterTable,
    "dinamic-table": DinamicTable,
    "dinamic-stock": DinamicStock,
    "dinamic-pivot": DinamicPivot,
    "crm-added": CrmAdded,
    "grp-added": GraphicAdded,
    "todo-added": TodoAdd,
    "counting-add": CountingAdd,
    "dinamic-apex-chart": DinamicApexChart,
    "dinamic-apex-column-chart": DinamicApexColumnChart
  },
  props: ["type", "url", "comp"],
  data() {
    return {
      type,
      url,
      comp,
      page: null
    };
  },
  created() {
    this.page = this.$route.params.paramsId;
  }
};
</script>

<style>
.con-vs-popup.fullscreen .vs-popup {
  width: 100%;
  height: auto;
}
</style>
