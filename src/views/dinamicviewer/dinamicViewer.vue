<template>
<div>
    <crm-added v-if="type == 0 && page != null && page.includes('GetSalesActivities')">
    </crm-added>
    <grp-added v-if="type == 0 && page != null && page.includes('GetGraphics')">
    </grp-added>
     <todo-added v-if="type == 0 && page != null && page.includes('GetTodo')">
    </todo-added>
    <counting-add v-if="type == 0 && page != null && page.includes('GetCountings')">
    </counting-add>
    <dinamic-table v-if="type == 4" :url="url"></dinamic-table>
    <dinamic-master-table v-if="type == 6" :url="url"></dinamic-master-table>
    <dinamic-pivot v-if="type == 5" :url="url"></dinamic-pivot>
    <dinamic-stock v-if="type == 7" :url="url"></dinamic-stock>
</div>
</template>

<script>
import DinamicMasterTable from "./dinamicMasterTable";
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
    },
    props: ["type", "url"],
    data() {
        return {
            type,
            url,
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
