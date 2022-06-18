<template>
<ul class="vx-timeline">
    <li v-for="item in data" :key="item.id">
        <div class="timeline-icon bg-success">
            <feather-icon icon="PlusIcon" svgClasses="text-white stroke-current w-5 h-5" />
        </div>
        <div class="timeline-info">
            <p class="font-semibold">{{ item.caption }}</p>
            <span class="activity-desc">{{ item.description.substring(0,100) }}</span>
        </div>
        <small class="text-grey activity-e-time">{{ item.created | moment("DD.MM.YYYY hh:mm") }}</small>
    </li>
</ul>
</template>

<script>
export default {
    name: 'vx-timeline',
    props: {
        data: {
            type: Array,
            required: true
        }
    },
    watch: {
        data(old) {
            //console.log(old);
        }
    }

}
</script>

<style lang="scss">
@import "@/assets/scss/vuexy/components/vxTimeline.scss";
</style>
