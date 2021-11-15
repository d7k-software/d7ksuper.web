<template>
<vx-card title-color="primary" :title="active_pages.caption" style="z-index:6 !important;">
    <div class="mt-5">
        <vs-tabs alignment="fixed" v-if="reRender">
            <vs-tab :label="component.name" v-for="component in active_pages.components.filter(x=>x.componentType!=8 && x.componentType!=9)" :key="component.key">
                <dinamic-viwer :type="component.componentType" :url="component.endPoint" :comp="component" />
            </vs-tab>
        </vs-tabs>
    </div>
</vx-card>
</template>

<script>
import DinamicViewer from "./dinamicviewer/dinamicViewer";
export default {
    components: {
        "dinamic-viwer": DinamicViewer,
    },
    data() {
        return {
            reRender: true,
            active_pages: {
                caption: "",
                components: [],
            },
            components: [],
        };
    },
    metaInfo() {
        return {
            title: this.active_pages.caption,
            subTitle: this.active_pages.caption,
        };
    },
    methods: {
        getData() {
            var menus = JSON.parse(localStorage.getItem("UserMenu"));
            var mapped = [];
            menus.forEach((menu) => {
                mapped.push(...menu.pages);
            });

            var params_id = this.$route.params.paramsId;
            this.active_pages = mapped.filter((x) => x.key == params_id)[0];
            console.warn(this.active_pages);
            if (this.active_pages == null) {
                this.$router.push({
                    name: "page-error-403",
                });
            }
            //this.metaInfo(this.active_pages.caption);
        },
    },
    created() {
        this.getData();
    },
    watch: {
        "$route.params.paramsId"() {
            this.getData();
            this.reRender = false;
            this.$nextTick(() => {
                this.reRender = true;
            });
        },
    },
};
</script>
