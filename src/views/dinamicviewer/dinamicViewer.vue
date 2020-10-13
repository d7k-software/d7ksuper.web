<template>
<div>
    <crm-added v-if="type==0">

    </crm-added>
    <dinamic-table v-if="type==4" :url="url"></dinamic-table>
    <dinamic-pivot v-if="type==5" :url="url"></dinamic-pivot>
</div>
</template>

<script>
import DinamicTable from "./dinamicTable";
import DinamicPivot from "./dinamicPivot";
import CrmAdded from "../cusomview/crmAdded";
export default {
    components: {
        "dinamic-table": DinamicTable,
        "dinamic-pivot": DinamicPivot,
        "crm-added": CrmAdded
    },
    props: ["type", "url"],
    data() {
        return {
            type,
            url
        }
    }
}
</script>
